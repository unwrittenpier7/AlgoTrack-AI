const OpenAI = require("openai");
const { env } = require("../config/env");
const ApiError = require("../utils/ApiError");

const OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1";
const OPENAI_BASE_URL = "https://api.openai.com/v1";
const DEFAULT_OPENROUTER_MODEL = "openai/gpt-4o-mini";
const DEFAULT_OPENAI_MODEL = "gpt-4o-mini";
const REQUEST_TIMEOUT_MS = 30000;
const MAX_RETRIES = 2;

const clientCache = new Map();

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const normalizeErrorMessage = (error) =>
  String(error?.message || error?.error?.message || "Unknown OpenRouter error");

const getErrorStatus = (error) =>
  Number(error?.status || error?.statusCode || error?.response?.status);

const getConfiguredProvider = () => {
  const configured = String(env.aiProvider || "auto").trim().toLowerCase();

  if (configured === "openrouter" || configured === "openai") {
    return configured;
  }

  if (String(env.openRouterApiKey || "").trim().startsWith("sk-or-")) {
    return "openrouter";
  }

  if (String(env.openAiApiKey || "").trim()) {
    return "openai";
  }

  if (String(env.openRouterApiKey || "").trim()) {
    return "openai";
  }

  return "openrouter";
};

const getConfiguredModel = (provider) => {
  const model =
    provider === "openai"
      ? String(env.openAiModel || DEFAULT_OPENAI_MODEL).trim()
      : String(env.openRouterModel || DEFAULT_OPENROUTER_MODEL).trim();

  if (!model) {
    throw new ApiError(
      503,
      provider === "openai" ? "OPENAI_MODEL is not configured" : "OPENROUTER_MODEL is not configured"
    );
  }

  return model;
};

const getClient = (provider) => {
  const providerKey = provider === "openai" ? env.openAiApiKey || env.openRouterApiKey : env.openRouterApiKey;

  if (!providerKey) {
    throw new ApiError(
      503,
      provider === "openai" ? "OPENAI_API_KEY is not configured" : "OPENROUTER_API_KEY is not configured"
    );
  }

  if (!clientCache.has(provider)) {
    clientCache.set(
      provider,
      provider === "openai"
        ? new OpenAI({
            apiKey: providerKey,
            baseURL: OPENAI_BASE_URL,
            timeout: REQUEST_TIMEOUT_MS,
            maxRetries: 0,
          })
        : new OpenAI({
            apiKey: providerKey,
            baseURL: OPENROUTER_BASE_URL,
            timeout: REQUEST_TIMEOUT_MS,
            maxRetries: 0,
            defaultHeaders: {
              Authorization: `Bearer ${providerKey}`,
              "HTTP-Referer": env.clientUrl,
              "X-Title": "ALGOTRACK AI",
            },
          })
    );
  }

  return clientCache.get(provider);
};

const extractJson = (text) => {
  const trimmed = String(text || "").trim();

  if (!trimmed) {
    throw new ApiError(502, "OpenRouter returned an empty response");
  }

  const fencedMatch = trimmed.match(/```json\s*([\s\S]*?)```/i);
  const jsonPayload = fencedMatch ? fencedMatch[1].trim() : trimmed;

  try {
    return JSON.parse(jsonPayload);
  } catch (parseError) {
    const startIndex = jsonPayload.indexOf("{");
    const endIndex = jsonPayload.lastIndexOf("}");

    if (startIndex >= 0 && endIndex > startIndex) {
      return JSON.parse(jsonPayload.slice(startIndex, endIndex + 1));
    }

    throw parseError;
  }
};

const isRetryableError = (error) => {
  const status = getErrorStatus(error);
  const code = String(error?.code || "").toUpperCase();
  const message = normalizeErrorMessage(error).toLowerCase();

  return (
    [408, 429, 500, 502, 503, 504].includes(status) ||
    code === "ETIMEDOUT" ||
    code === "ECONNRESET" ||
    code === "ECONNABORTED" ||
    message.includes("timeout") ||
    message.includes("temporarily unavailable") ||
    message.includes("rate limit") ||
    message.includes("server error")
  );
};

const buildApiError = (error, modelName, provider) => {
  const message = normalizeErrorMessage(error);
  const status = getErrorStatus(error);
  const providerLabel = provider === "openai" ? "OpenAI" : "OpenRouter";

  if (status === 401 || status === 403) {
    return new ApiError(
      503,
      `${providerLabel} API key is not authorized for model "${modelName}": ${message}`
    );
  }

  if (status === 404 || message.toLowerCase().includes("model")) {
    return new ApiError(503, `Invalid ${providerLabel} model "${modelName}": ${message}`);
  }

  return new ApiError(502, `${providerLabel} request failed for model "${modelName}": ${message}`);
};

const requestWithRetry = async (runner, modelName, operation, provider) => {
  let lastError = null;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt += 1) {
    try {
      return await runner();
    } catch (error) {
      lastError = error;
      const wrapped = error instanceof ApiError ? error : buildApiError(error, modelName, provider);

      if (attempt < MAX_RETRIES && isRetryableError(error)) {
        const delayMs = 300 * 2 ** attempt;
        console.warn(`[AI] ${operation} retry ${attempt + 1} for ${provider} model "${modelName}" after ${delayMs}ms`, {
          message: wrapped.message,
          status: wrapped.statusCode,
        });
        await sleep(delayMs);
        continue;
      }

      console.error(`[AI] ${operation} failed for ${provider} model "${modelName}"`, {
        message: wrapped.message,
        status: wrapped.statusCode,
        name: wrapped.name,
        stack: error.stack,
      });
      throw wrapped;
    }
  }

  throw lastError instanceof ApiError ? lastError : buildApiError(lastError, modelName, provider);
};

const generateText = async (prompt) => {
  const provider = getConfiguredProvider();
  const modelName = getConfiguredModel(provider);
  const ai = getClient(provider);

  const response = await requestWithRetry(
    () =>
      ai.chat.completions.create({
        model: modelName,
        messages: [{ role: "user", content: prompt }],
        temperature: 0.2,
      }),
    modelName,
    "generateText",
    provider
  );

  const text = response?.choices?.[0]?.message?.content;
  const normalizedText = Array.isArray(text)
    ? text
        .map((part) => (typeof part === "string" ? part : part?.text || ""))
        .join("")
    : String(text || "").trim();

  if (!normalizedText) {
    throw new ApiError(502, "OpenRouter returned an empty response");
  }

  return normalizedText;
};

const generateJson = async (prompt) => {
  const jsonPrompt = `${prompt}\n\nReturn valid JSON only.`;
  const text = await generateText(jsonPrompt);
  return extractJson(text);
};

const logOpenRouterConfig = () => {
  const provider = getConfiguredProvider();
  const modelName = getConfiguredModel(provider);
  const keyConfigured =
    provider === "openai"
      ? Boolean(env.openAiApiKey || env.openRouterApiKey)
      : Boolean(env.openRouterApiKey);

  console.log(`[AI] Provider: ${provider}`);
  console.log(`[AI] API key configured: ${keyConfigured}`);
  console.log(`[AI] Model: ${modelName}`);
  console.log(`[AI] Base URL: ${provider === "openai" ? OPENAI_BASE_URL : OPENROUTER_BASE_URL}`);
  console.log(`[AI] Timeout: ${REQUEST_TIMEOUT_MS}ms`);
};

module.exports = {
  generateText,
  generateJson,
  logOpenRouterConfig,
};
