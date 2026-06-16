const asyncHandler = require("../utils/asyncHandler");
const { generateStudyPlan } = require("../services/aiStudyPlan");
const { generatePerformanceReview } = require("../services/aiCoachService");
const { explainRecommendedProblem } = require("../services/aiRecommendationExplainService");
const { generateText } = require("../services/openRouterService");

// The route contract stays the same while the service layer handles OpenRouter.
const createStudyPlan = asyncHandler(async (req, res) => {
  const studyPlan = await generateStudyPlan(req.body);
  res.json(studyPlan);
});

const createPerformanceReview = asyncHandler(async (req, res) => {
  const review = await generatePerformanceReview(req.body);

  res.json({
    success: true,
    data: review,
  });
});

const explainProblemRecommendation = asyncHandler(async (req, res) => {
  const explanation = await explainRecommendedProblem(req.body);

  res.json({
    success: true,
    data: explanation,
  });
});

const testOpenRouterConnection = asyncHandler(async (req, res) => {
  const response = await generateText("Reply with exactly: OpenRouter is working");

  res.json({
    success: true,
    data: {
      response,
    },
  });
});

module.exports = {
  createStudyPlan,
  createPerformanceReview,
  explainProblemRecommendation,
  testOpenRouterConnection,
};
