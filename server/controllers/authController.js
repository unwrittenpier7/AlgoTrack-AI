const bcrypt = require("bcryptjs");
const db = require("../config/db");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");
const { signToken } = require("../utils/jwt");

const buildAuthResponse = (user) => ({
  token: signToken({ userId: user.id }),
  user,
});

const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    throw new ApiError(400, "Name, email, and password are required");
  }

  const existingUser = await db.query("SELECT id FROM users WHERE email = $1", [email]);
  if (existingUser.rows.length) {
    throw new ApiError(409, "Email is already registered");
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const { rows } = await db.query(
    `
      INSERT INTO users (name, email, password)
      VALUES ($1, $2, $3)
      RETURNING id, name, email, leetcode_username, created_at
    `,
    [name, email, hashedPassword]
  );

  res.status(201).json(buildAuthResponse(rows[0]));
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, "Email and password are required");
  }

  const { rows } = await db.query("SELECT * FROM users WHERE email = $1", [email]);
  const user = rows[0];

  if (!user) {
    throw new ApiError(401, "Invalid credentials");
  }

  const passwordMatch = await bcrypt.compare(password, user.password);
  if (!passwordMatch) {
    throw new ApiError(401, "Invalid credentials");
  }

  res.json(
    buildAuthResponse({
      id: user.id,
      name: user.name,
      email: user.email,
      leetcode_username: user.leetcode_username,
      created_at: user.created_at,
    })
  );
});

const me = asyncHandler(async (req, res) => {
  res.json({ user: req.user });
});

module.exports = {
  register,
  login,
  me,
};
