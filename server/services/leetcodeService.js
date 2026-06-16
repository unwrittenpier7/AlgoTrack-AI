const axios = require("axios");
const ApiError = require("../utils/ApiError");

const LEETCODE_ENDPOINT = "https://leetcode.com/graphql";

const profileQuery = `
  query userPublicProfile($username: String!) {
    matchedUser(username: $username) {
      submitStats {
        acSubmissionNum {
          difficulty
          count
        }
      }
      profile {
        ranking
      }
    }
    userContestRanking(username: $username) {
      rating
      globalRanking
    }
    userContestRankingHistory(username: $username) {
      attended
      trendDirection
      problemsSolved
      totalProblems
      finishTimeInSeconds
      rating
      ranking
      contest {
        title
        startTime
      }
    }
  }
`;

const normalizeSubmissionStats = (submissionStats = []) => {
  const stats = submissionStats.reduce((accumulator, item) => {
    accumulator[item.difficulty.toLowerCase()] = item.count;
    return accumulator;
  }, {});

  return {
    totalSolved: stats.all || 0,
    easySolved: stats.easy || 0,
    mediumSolved: stats.medium || 0,
    hardSolved: stats.hard || 0,
  };
};

const buildMonthlyActivity = (contestHistory = []) => {
  const monthMap = new Map();

  contestHistory.forEach((contest) => {
    if (!contest.attended || !contest.contest?.startTime) {
      return;
    }

    const monthLabel = new Date(contest.contest.startTime * 1000).toLocaleString(
      "en-US",
      { month: "short", year: "numeric" }
    );

    const current = monthMap.get(monthLabel) || {
      month: monthLabel,
      solved: 0,
      contests: 0,
    };

    current.solved += contest.problemsSolved || 0;
    current.contests += 1;
    monthMap.set(monthLabel, current);
  });

  return Array.from(monthMap.values()).slice(-6);
};

const fetchLeetCodeProfile = async (username) => {
  try {
    const normalizedUsername = String(username || "").trim();

    if (!normalizedUsername) {
      throw new ApiError(400, "LeetCode username is required");
    }

    const response = await axios.post(
      LEETCODE_ENDPOINT,
      {
        query: profileQuery,
        variables: { username: normalizedUsername },
      },
      {
        headers: {
          "Content-Type": "application/json",
          Referer: `https://leetcode.com/${normalizedUsername}/`,
        },
      }
    );

    if (response.data?.errors?.length) {
      throw new ApiError(
        502,
        response.data.errors[0]?.message || "LeetCode GraphQL rejected the request"
      );
    }

    const payload = response.data?.data;
    const matchedUser = payload?.matchedUser;

    if (!matchedUser) {
      throw new ApiError(404, "LeetCode user not found");
    }

    const stats = normalizeSubmissionStats(
      matchedUser.submitStats?.acSubmissionNum || []
    );
    const contestRanking = payload?.userContestRanking || {};
    const contestHistory = (payload?.userContestRankingHistory || [])
      .filter((contest) => contest.attended)
      .map((contest) => ({
        contestName: contest.contest?.title || "Unknown Contest",
        rating: Number(contest.rating || 0),
        ranking: Number(contest.ranking || 0),
        problemsSolved: Number(contest.problemsSolved || 0),
        totalProblems: Number(contest.totalProblems || 0),
        contestDate: new Date(
          (contest.contest?.startTime || contest.finishTimeInSeconds) * 1000
        ).toISOString(),
      }));

    return {
      ...stats,
      contestRating: Number(contestRanking.rating || 0),
      ranking: Number(
        contestRanking.globalRanking || matchedUser.profile?.ranking || 0
      ),
      contests: contestHistory,
      monthlyActivity: buildMonthlyActivity(payload?.userContestRankingHistory || []),
    };
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }

    const upstreamMessage =
      error.response?.data?.errors?.[0]?.message ||
      error.response?.data?.error ||
      error.message;

    throw new ApiError(
      error.response?.status || 502,
      `Unable to fetch data from LeetCode right now${upstreamMessage ? `: ${upstreamMessage}` : ""}`
    );
  }
};

module.exports = {
  fetchLeetCodeProfile,
};
