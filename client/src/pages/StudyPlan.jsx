import { useEffect, useState } from "react";
import AppShell from "../components/AppShell.jsx";
import EmptyState from "../components/EmptyState.jsx";
import LoadingState from "../components/LoadingState.jsx";
import StudyPlanCard from "../components/StudyPlanCard.jsx";
import { aiApi, analysisApi, leetcodeApi, profileApi } from "../services/api.js";

function StudyPlan() {
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");
  const [profile, setProfile] = useState(null);
  const [leetcodeData, setLeetcodeData] = useState(null);
  const [analysis, setAnalysis] = useState({ weakTopics: [] });
  const [plan, setPlan] = useState(null);

  const generatePlan = async (leetcodeSummary, analysisData) => {
    setGenerating(true);
    setError("");

    try {
      const { data } = await aiApi.createStudyPlan({
        solvedProblems: leetcodeSummary.totalSolved,
        contestRating: leetcodeSummary.contestRating,
        weakTopics: analysisData.weakTopics,
      });

      setPlan(data);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to generate study plan.");
    } finally {
      setGenerating(false);
    }
  };

  useEffect(() => {
    const loadPage = async () => {
      setLoading(true);
      setError("");

      try {
        const { data: profileData } = await profileApi.get();
        setProfile(profileData);

        if (!profileData.leetcode_username) {
          setLeetcodeData(null);
          setAnalysis({ weakTopics: [] });
          setPlan(null);
          return;
        }

        const [leetcodeResponse, analysisResponse] = await Promise.all([
          leetcodeApi.getProfile(profileData.leetcode_username),
          analysisApi.getWeakTopics(),
        ]);

        setLeetcodeData(leetcodeResponse.data);
        setAnalysis(analysisResponse.data);
        await generatePlan(leetcodeResponse.data, analysisResponse.data);
      } catch (requestError) {
        setError(requestError.response?.data?.message || "Unable to load study plan.");
      } finally {
        setLoading(false);
      }
    };

    loadPage();
  }, []);

  const handleGenerate = async () => {
    if (!leetcodeData) {
      return;
    }

    await generatePlan(leetcodeData, analysis);
  };

  return (
    <AppShell>
      {loading && !profile ? (
        <LoadingState title="Generating roadmap" description="Combining your solve history, rating, and weak topics into a 30-day plan." />
      ) : error && !plan ? (
        <EmptyState title="Study plan unavailable" description={error} />
      ) : !profile?.leetcode_username ? (
        <EmptyState
          title="Connect LeetCode before generating a plan"
          description="Add your LeetCode username in profile settings so the roadmap can be personalized."
        />
      ) : (
        <div>
          <div className="panel mb-6 p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-brand-600 dark:text-brand-300">
                  AI study planner
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold text-slate-900 dark:text-white">
                  Your personalized 30-day roadmap
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">
                  OpenRouter generates the roadmap first, and the rule-based planner stays as a safe fallback.
                </p>
              </div>

              <button
                type="button"
                className="btn-primary"
                onClick={handleGenerate}
                disabled={generating || !leetcodeData}
              >
                {generating ? "Generating..." : "Generate AI Study Plan"}
              </button>
            </div>

            {plan ? (
              <div className="mt-5 flex flex-wrap gap-3 text-sm">
                <span className="rounded-full bg-brand-100 px-4 py-2 font-semibold text-brand-700 dark:bg-brand-900/40 dark:text-brand-300">
                  Source: {plan.source === "openrouter" ? "ai-generated" : "rule-based"}
                </span>
                {plan.fallbackReason ? (
                  <span className="rounded-full bg-amber-100 px-4 py-2 font-semibold text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
                    Fallback used: {plan.fallbackReason}
                  </span>
                ) : null}
              </div>
            ) : null}
          </div>

          {plan ? (
            <div className="grid gap-4 md:grid-cols-2">
              {plan.roadmap.map((item) => (
                <StudyPlanCard key={item.day} item={item} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No roadmap generated yet"
              description="Use the button above to generate an AI-backed plan or let the fallback planner build one if the model is unavailable."
            />
          )}
        </div>
      )}
    </AppShell>
  );
}

export default StudyPlan;
