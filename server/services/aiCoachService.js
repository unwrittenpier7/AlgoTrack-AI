const { generateJson } = require("./openRouterService");

const normalizeArray = (value) =>
  Array.isArray(value)
    ? value.map((item) => String(item).trim()).filter(Boolean)
    : [];

const generatePerformanceReview = async (profile) => {
  const prompt = `
You are an AI performance coach for competitive programming.
Analyze this user profile and return valid JSON only.

Return this exact shape:
{
  "strengths": ["..."],
  "weaknesses": ["..."],
  "recommendations": ["..."],
  "summary": "..."
}

Rules:
- strengths must contain 3 concise bullet-style strings
- weaknesses must contain 3 concise bullet-style strings
- recommendations must contain 4 actionable strings
- summary must be 2-4 sentences
- Use the profile data only
- Mention contest rating, solved count, difficulty distribution, and weak topics

Profile:
${JSON.stringify(profile, null, 2)}
`;

  const review = await generateJson(prompt);

  return {
    strengths: normalizeArray(review.strengths).slice(0, 3),
    weaknesses: normalizeArray(review.weaknesses).slice(0, 3),
    recommendations: normalizeArray(review.recommendations).slice(0, 4),
    summary: String(review.summary || "").trim() || "The AI returned no summary, so the review focuses on the strongest available signals.",
  };
};

module.exports = {
  generatePerformanceReview,
};
