const db = require("../config/db");
const asyncHandler = require("../utils/asyncHandler");
const { analyzeWeakTopics } = require("../services/analysisService");

const getWeakTopics = asyncHandler(async (req, res) => {
  const [statsResult, contestsResult] = await Promise.all([
    db.query("SELECT * FROM problem_stats WHERE user_id = $1", [req.user.id]),
    db.query(
      "SELECT rating FROM contest_history WHERE user_id = $1 ORDER BY contest_date DESC LIMIT 1",
      [req.user.id]
    ),
  ]);

  const stats = statsResult.rows[0] || {};
  const latestContest = contestsResult.rows[0] || {};

  const analysis = analyzeWeakTopics({
    totalSolved: stats.total_solved,
    easySolved: stats.easy_count,
    mediumSolved: stats.medium_count,
    hardSolved: stats.hard_count,
    contestRating: latestContest.rating,
  });

  res.json(analysis);
});

module.exports = {
  getWeakTopics,
};
