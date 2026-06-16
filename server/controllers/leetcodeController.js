const asyncHandler = require("../utils/asyncHandler");
const { fetchLeetCodeProfile } = require("../services/leetcodeService");

const getLeetCodeProfile = asyncHandler(async (req, res) => {
  const profile = await fetchLeetCodeProfile(req.params.username);
  res.json(profile);
});

module.exports = {
  getLeetCodeProfile,
};
