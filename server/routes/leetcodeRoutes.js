const express = require("express");
const { getLeetCodeProfile } = require("../controllers/leetcodeController");

const router = express.Router();

router.get("/:username", getLeetCodeProfile);

module.exports = router;
