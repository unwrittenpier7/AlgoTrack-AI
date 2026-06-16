const PROBLEM_BANK = [
  { title: "Number of Islands", slug: "number-of-islands", topic: "Graphs", difficulty: "Medium" },
  { title: "Course Schedule", slug: "course-schedule", topic: "Graphs", difficulty: "Medium" },
  { title: "Clone Graph", slug: "clone-graph", topic: "Graphs", difficulty: "Medium" },
  { title: "Longest Increasing Subsequence", slug: "longest-increasing-subsequence", topic: "DP", difficulty: "Medium" },
  { title: "Coin Change", slug: "coin-change", topic: "DP", difficulty: "Medium" },
  { title: "Partition Equal Subset Sum", slug: "partition-equal-subset-sum", topic: "DP", difficulty: "Medium" },
  { title: "Combination Sum", slug: "combination-sum", topic: "Backtracking", difficulty: "Medium" },
  { title: "Word Search", slug: "word-search", topic: "Backtracking", difficulty: "Medium" },
  { title: "Subsets", slug: "subsets", topic: "Backtracking", difficulty: "Medium" },
  { title: "Kth Largest Element in an Array", slug: "kth-largest-element-in-an-array", topic: "Heap", difficulty: "Medium" },
  { title: "Binary Search", slug: "binary-search", topic: "Binary Search", difficulty: "Easy" },
  { title: "Search in Rotated Sorted Array", slug: "search-in-rotated-sorted-array", topic: "Binary Search", difficulty: "Medium" },
  { title: "Merge Intervals", slug: "merge-intervals", topic: "Arrays", difficulty: "Medium" },
  { title: "3Sum", slug: "3sum", topic: "Arrays", difficulty: "Medium" },
  { title: "Minimum Window Substring", slug: "minimum-window-substring", topic: "Strings", difficulty: "Hard" },
];

const difficultyForProfile = ({ solvedCount = 0, rating = 0 }) => {
  if (rating > 1700 || solvedCount > 300) return "Hard";
  if (rating > 1400 || solvedCount > 120) return "Medium";
  return "Easy";
};

const getRecommendedProblems = ({ weakTopics = [], rating = 0, solvedCount = 0 }) => {
  const targetDifficulty = difficultyForProfile({ solvedCount, rating });

  const ranked = PROBLEM_BANK
    .map((problem) => {
      const topicScore = weakTopics.includes(problem.topic) ? 3 : 1;
      const difficultyScore = problem.difficulty === targetDifficulty ? 2 : 0;
      return { ...problem, score: topicScore + difficultyScore };
    })
    .sort((left, right) => right.score - left.score)
    .slice(0, 10)
    .map((problem) => ({
      title: problem.title,
      topic: problem.topic,
      difficulty: problem.difficulty,
      url: `https://leetcode.com/problems/${problem.slug}/`,
    }));

  return ranked;
};

module.exports = {
  getRecommendedProblems,
};
