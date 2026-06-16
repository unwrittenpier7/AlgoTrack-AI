const express = require("express");
const { getWeakTopics } = require("../controllers/analysisController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/topics", protect, getWeakTopics);

module.exports = router;
