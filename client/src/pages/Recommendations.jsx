import { useEffect, useState } from "react";
import AppShell from "../components/AppShell.jsx";
import EmptyState from "../components/EmptyState.jsx";
import LoadingState from "../components/LoadingState.jsx";
import RecommendationExplainCard from "../components/RecommendationExplainCard.jsx";
import { aiApi, recommendationApi } from "../services/api.js";

function Recommendations() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [payload, setPayload] = useState(null);
  const [expandedTitle, setExpandedTitle] = useState("");
  const [explanations, setExplanations] = useState({});
  const [explanationErrors, setExplanationErrors] = useState({});
  const [explanationLoadingTitle, setExplanationLoadingTitle] = useState("");

  useEffect(() => {
    const loadRecommendations = async () => {
      try {
        const { data } = await recommendationApi.getRecommendations();
        setPayload(data);
      } catch (requestError) {
        setError(requestError.response?.data?.message || "Unable to fetch recommendations.");
      } finally {
        setLoading(false);
      }
    };

    loadRecommendations();
  }, []);

  const handleToggle = (title) => {
    setExpandedTitle((current) => (current === title ? "" : title));
  };

  const handleExplain = async (item) => {
    if (!payload?.userProfile) {
      setExplanationErrors((current) => ({
        ...current,
        [item.title]: "User profile is not available for explanation context.",
      }));
      setExpandedTitle(item.title);
      return;
    }

    setExpandedTitle(item.title);
    setExplanationLoadingTitle(item.title);
    setExplanationErrors((current) => ({
      ...current,
      [item.title]: "",
    }));

    try {
      const { data } = await aiApi.explainProblem({
        title: item.title,
        topic: item.topic,
        difficulty: item.difficulty,
        userProfile: payload.userProfile,
      });

      setExplanations((current) => ({
        ...current,
        [item.title]: data.data.explanation,
      }));
    } catch (requestError) {
      setExplanationErrors((current) => ({
        ...current,
        [item.title]: requestError.response?.data?.message || "Unable to generate explanation.",
      }));
    } finally {
      setExplanationLoadingTitle("");
    }
  };

  return (
    <AppShell>
      {loading ? (
        <LoadingState title="Fetching recommendations" description="Scoring problems based on weak topics, rating, and solved count." />
      ) : error ? (
        <EmptyState title="Recommendations unavailable" description={error} />
      ) : (
        <div className="space-y-6">
          <div className="panel p-6">
            <p className="text-xs uppercase tracking-[0.35em] text-brand-600 dark:text-brand-300">
              Practice queue
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-slate-900 dark:text-white">
              Recommended LeetCode problems
            </h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {payload.weakTopics.map((topic) => (
                <span
                  key={topic}
                  className="rounded-full bg-brand-100 px-4 py-2 text-sm font-semibold text-brand-700 dark:bg-brand-900/40 dark:text-brand-300"
                >
                  {topic}
                </span>
              ))}
            </div>

            {payload.userProfile ? (
              <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-2xl border border-slate-200 bg-white/60 p-4 dark:border-slate-700 dark:bg-slate-950/40">
                  <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Solved</p>
                  <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">
                    {payload.userProfile.solvedProblems}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white/60 p-4 dark:border-slate-700 dark:bg-slate-950/40">
                  <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Rating</p>
                  <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">
                    {Math.round(payload.userProfile.contestRating)}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white/60 p-4 dark:border-slate-700 dark:bg-slate-950/40">
                  <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Ranking</p>
                  <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">
                    {payload.userProfile.ranking?.toLocaleString?.() || payload.userProfile.ranking}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white/60 p-4 dark:border-slate-700 dark:bg-slate-950/40">
                  <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Profile</p>
                  <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
                    {payload.userProfile.leetcode_username}
                  </p>
                </div>
              </div>
            ) : null}
          </div>

          <div className="grid gap-4">
            {payload.recommendations.map((item) => (
              <RecommendationExplainCard
                key={item.title}
                item={item}
                expanded={expandedTitle === item.title}
                loading={explanationLoadingTitle === item.title}
                error={explanationErrors[item.title] || ""}
                explanation={explanations[item.title] || ""}
                onToggle={() => handleToggle(item.title)}
                onExplain={() => handleExplain(item)}
              />
            ))}
          </div>
        </div>
      )}
    </AppShell>
  );
}

export default Recommendations;
