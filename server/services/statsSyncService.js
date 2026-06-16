const db = require("../config/db");
const { fetchLeetCodeProfile } = require("./leetcodeService");

const syncUserLeetCodeData = async (userId, leetcodeUsername) => {
  if (!leetcodeUsername) {
    return null;
  }

  const profile = await fetchLeetCodeProfile(leetcodeUsername);

  const updateResult = await db.query(
    `
      UPDATE problem_stats
      SET
        easy_count = $2,
        medium_count = $3,
        hard_count = $4,
        total_solved = $5,
        last_updated = NOW()
      WHERE user_id = $1
    `,
    [userId, profile.easySolved, profile.mediumSolved, profile.hardSolved, profile.totalSolved]
  );

  if (updateResult.rowCount === 0) {
    await db.query(
      `
        INSERT INTO problem_stats (user_id, easy_count, medium_count, hard_count, total_solved, last_updated)
        VALUES ($1, $2, $3, $4, $5, NOW())
      `,
      [userId, profile.easySolved, profile.mediumSolved, profile.hardSolved, profile.totalSolved]
    );
  }

  await db.query("DELETE FROM contest_history WHERE user_id = $1", [userId]);

  for (const contest of profile.contests) {
    await db.query(
      `
        INSERT INTO contest_history (user_id, contest_name, rating, ranking, contest_date)
        VALUES ($1, $2, $3, $4, $5)
      `,
      [
        userId,
        contest.contestName,
        contest.rating,
        contest.ranking,
        contest.contestDate,
      ]
    );
  }

  return profile;
};

module.exports = {
  syncUserLeetCodeData,
};
