const db = require("../config/db");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");
const { syncUserLeetCodeData } = require("../services/statsSyncService");

const getProfile = asyncHandler(async (req, res) => {
  const { rows } = await db.query(
    "SELECT id, name, email, leetcode_username, created_at FROM users WHERE id = $1",
    [req.user.id]
  );

  res.json(rows[0]);
});

const updateProfile = asyncHandler(async (req, res) => {
  const { name, leetcode_username: leetcodeUsername } = req.body;
  const normalizedName = String(name || "").trim();
  const normalizedUsername = String(leetcodeUsername || "").trim();

  if (!normalizedName) {
    throw new ApiError(400, "Name is required");
  }

  const { rows } = await db.query(
    `
      UPDATE users
      SET name = $1, leetcode_username = $2
      WHERE id = $3
      RETURNING id, name, email, leetcode_username, created_at
    `,
    [normalizedName, normalizedUsername || null, req.user.id]
  );

  let stats = null;
  let syncError = null;

  if (normalizedUsername) {
    try {
      stats = await syncUserLeetCodeData(req.user.id, normalizedUsername);
    } catch (error) {
      syncError = error.message;
    }
  }

  res.json({
    profile: rows[0],
    syncedStats: stats,
    syncError,
  });
});

module.exports = {
  getProfile,
  updateProfile,
};
