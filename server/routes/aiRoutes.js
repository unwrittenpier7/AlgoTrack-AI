const express = require("express");
const {
  createStudyPlan,
  createPerformanceReview,
  explainProblemRecommendation,
  testOpenRouterConnection,
} = require("../controllers/aiController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/test", protect, testOpenRouterConnection);
router.post("/study-plan", protect, createStudyPlan);
router.post("/coach", protect, createPerformanceReview);
router.post("/explain-problem", protect, explainProblemRecommendation);

module.exports = router;
