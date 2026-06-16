const dayTemplate = (day, focus, tasks) => ({
  day,
  focus,
  tasks,
});

const { generateJson } = require("./openRouterService");

const getFallbackReason = (error) => {
  const status = Number(error?.status || error?.statusCode || error?.response?.status);
  const message = String(error?.message || "").toLowerCase();

  if (status === 401 || status === 403 || message.includes("authentication") || message.includes("authorized")) {
    return "AI provider unavailable. Showing the rule-based plan.";
  }

  if (message.includes("model") || status === 404) {
    return "Configured AI model is unavailable. Showing the rule-based plan.";
  }

  return "AI generation failed. Showing the rule-based plan.";
};

const generateRuleBasedStudyPlan = ({ solvedProblems = 0, contestRating = 0, weakTopics = [] }) => {
  const baseline = solvedProblems > 250 ? "advanced" : solvedProblems > 120 ? "intermediate" : "foundation";
  const intensity = contestRating > 1700 ? "high" : contestRating > 1400 ? "medium" : "steady";
  const topics = weakTopics.length ? weakTopics : ["Graphs", "DP", "Backtracking"];

  const roadmap = Array.from({ length: 30 }, (_, index) => {
    const day = index + 1;
    const focus = topics[index % topics.length];
    const practiceCount = intensity === "high" ? 4 : intensity === "medium" ? 3 : 2;
    const revisionLabel = baseline === "advanced" ? "editorial reverse-engineering" : "guided pattern review";

    return dayTemplate(day, focus, [
      `Solve ${practiceCount} ${focus} problems with increasing difficulty.`,
      `Spend 30 minutes on ${revisionLabel} for ${focus}.`,
      `Write a short reflection on mistakes and retry the hardest problem.`,
      day % 5 === 0
        ? "Run a timed mock contest and review accuracy under pressure."
        : "Track time complexity and note one optimization opportunity.",
    ]);
  });

  return {
    roadmap,
    promptTemplate: `Create a ${baseline} 30-day LeetCode plan with ${intensity} intensity focusing on ${topics.join(", ")}.`,
    source: "rule-based",
  };
};

const normalizeRoadmap = (roadmap = []) =>
  roadmap.slice(0, 30).map((item, index) => ({
    day: Number(item.day || index + 1),
    focus: String(item.focus || "Mixed Practice"),
    tasks: Array.isArray(item.tasks)
      ? item.tasks.map((task) => String(task))
      : ["Review problem patterns and solve targeted practice questions."],
  }));

const generateStudyPlan = async ({ solvedProblems = 0, contestRating = 0, weakTopics = [] }) => {
  const fallbackPlan = generateRuleBasedStudyPlan({
    solvedProblems,
    contestRating,
    weakTopics,
  });

  const prompt = `
You are an AI study planner for LeetCode.
Return valid JSON only with this exact shape:
{
  "roadmap": [
    {
      "day": 1,
      "focus": "Topic name",
      "tasks": ["task 1", "task 2", "task 3", "task 4"]
    }
  ]
}

Rules:
- Generate exactly 30 roadmap items
- Days must be numbered 1 through 30
- Each day must include 3 to 4 short actionable tasks
- Focus on weak topics, contest improvement, and balanced progression
- Use this profile only:
${JSON.stringify({ solvedProblems, contestRating, weakTopics }, null, 2)}
`;

  try {
    const aiPlan = await generateJson(prompt);
    const roadmap = normalizeRoadmap(aiPlan.roadmap || []);

    if (roadmap.length !== 30) {
      throw new Error("OpenRouter did not return exactly 30 study-plan days");
    }

    return {
      roadmap,
      source: "openrouter",
    };
  } catch (error) {
    console.error("OpenRouter study plan generation failed, falling back to rule-based plan", {
      message: error.message,
      stack: error.stack,
      name: error.name,
      status: error.status,
    });

    return {
      ...fallbackPlan,
      fallbackReason: getFallbackReason(error),
    };
  }
};

module.exports = {
  generateStudyPlan,
  generateRuleBasedStudyPlan,
};
