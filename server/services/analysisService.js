const TOPIC_LIBRARY = [
  "Arrays",
  "Strings",
  "Linked Lists",
  "Trees",
  "Graphs",
  "DP",
  "Greedy",
  "Backtracking",
  "Heap",
  "Binary Search",
];

const analyzeWeakTopics = ({ totalSolved = 0, easySolved = 0, mediumSolved = 0, hardSolved = 0, contestRating = 0 }) => {
  const scores = {
    Arrays: totalSolved > 120 ? 72 : 45,
    Strings: easySolved > 40 ? 68 : 47,
    "Linked Lists": mediumSolved > 30 ? 63 : 41,
    Trees: mediumSolved > 45 ? 69 : 43,
    Graphs: contestRating > 1500 ? 58 : 36,
    DP: hardSolved > 20 ? 54 : 31,
    Greedy: totalSolved > 90 ? 62 : 44,
    Backtracking: hardSolved > 10 ? 51 : 29,
    Heap: mediumSolved > 35 ? 57 : 38,
    "Binary Search": easySolved > 55 ? 64 : 42,
  };

  const weakTopics = TOPIC_LIBRARY
    .map((topic) => ({ topic, score: scores[topic] }))
    .sort((left, right) => left.score - right.score)
    .slice(0, 3)
    .map((entry) => entry.topic);

  return { weakTopics };
};

module.exports = {
  analyzeWeakTopics,
  TOPIC_LIBRARY,
};
