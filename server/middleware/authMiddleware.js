const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");
const { verifyToken } = require("../utils/jwt");
const db = require("../config/db");

const protect = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;

  if (!token) {
    throw new ApiError(401, "Authentication token is required");
  }

  const decoded = verifyToken(token);
  const { rows } = await db.query(
    "SELECT id, name, email, leetcode_username, created_at FROM users WHERE id = $1",
    [decoded.userId]
  );

  if (!rows.length) {
    throw new ApiError(401, "User account not found");
  }

  req.user = rows[0];
  next();
});

module.exports = { protect };
