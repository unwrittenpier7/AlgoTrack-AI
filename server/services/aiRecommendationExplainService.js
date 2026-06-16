const { generateJson } = require("./openRouterService");

const explainRecommendedProblem = async ({ title, topic, difficulty, userProfile }) => {
  const prompt = `
You explain why a LeetCode problem was recommended to a user.
Return valid JSON only with this shape:
{
  "explanation": ""
}

Rules:
- explanation must be 2-3 sentences
- Explain the topic fit, skill progression, and why it matches the user's current profile
- Mention weak topics when relevant
- Keep it practical and specific

Problem:
${JSON.stringify({ title, topic, difficulty }, null, 2)}

User Profile:
${JSON.stringify(userProfile || {}, null, 2)}
`;

  const result = await generateJson(prompt);

  return {
    explanation:
      String(result.explanation || "").trim() ||
      "This problem fits your profile because it reinforces a topic you should keep practicing.",
  };
};

module.exports = {
  explainRecommendedProblem,
};
