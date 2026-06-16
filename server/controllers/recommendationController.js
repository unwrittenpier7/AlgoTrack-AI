const db = require("../config/db");
const asyncHandler = require("../utils/asyncHandler");
const { analyzeWeakTopics } = require("../services/analysisService");
const { getRecommendedProblems } = require("../services/recommendationService");

const getRecommendations = asyncHandler(async (req, res) => {
  const [statsResult, contestsResult] = await Promise.all([
    db.query("SELECT * FROM problem_stats WHERE user_id = $1", [req.user.id]),
    db.query(
      "SELECT rating, ranking FROM contest_history WHERE user_id = $1 ORDER BY contest_date DESC LIMIT 1",
      [req.user.id]
    ),
  ]);

  const stats = statsResult.rows[0] || {};
  const rating = Number(contestsResult.rows[0]?.rating || 0);
  const totalSolved = Number(stats.total_solved || 0);

  const { weakTopics } = analyzeWeakTopics({
    totalSolved,
    easySolved: stats.easy_count,
    mediumSolved: stats.medium_count,
    hardSolved: stats.hard_count,
    contestRating: rating,
  });

  const recommendations = getRecommendedProblems({
    weakTopics,
    rating,
    solvedCount: totalSolved,
  });

  res.json({
    recommendations,
    weakTopics,
    userProfile: {
      id: req.user.id,
      name: req.user.name,
      email: req.user.email,
      leetcode_username: req.user.leetcode_username,
      solvedProblems: totalSolved,
      easySolved: Number(stats.easy_count || 0),
      mediumSolved: Number(stats.medium_count || 0),
      hardSolved: Number(stats.hard_count || 0),
      contestRating: rating,
      ranking: Number(contestsResult.rows[0]?.ranking || 0),
      weakTopics,
    },
  });
});

module.exports = {
  getRecommendations,
};
