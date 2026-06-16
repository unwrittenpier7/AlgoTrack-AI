import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Link } from "react-router-dom";
import AppShell from "../components/AppShell.jsx";
import AiCoachPanel from "../components/AiCoachPanel.jsx";
import ContestChart from "../components/ContestChart.jsx";
import DifficultyPieChart from "../components/DifficultyPieChart.jsx";
import EmptyState from "../components/EmptyState.jsx";
import LoadingState from "../components/LoadingState.jsx";
import RatingChart from "../components/RatingChart.jsx";
import StatsCard from "../components/StatsCard.jsx";
import { aiApi, analysisApi, leetcodeApi, profileApi } from "../services/api.js";

function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [profile, setProfile] = useState(null);
  const [leetcodeData, setLeetcodeData] = useState(null);
  const [analysis, setAnalysis] = useState({ weakTopics: [] });
  const [coachLoading, setCoachLoading] = useState(false);
  const [coachError, setCoachError] = useState("");
  const [coachReview, setCoachReview] = useState(null);

  useEffect(() => {
    const loadDashboard = async () => {
      setLoading(true);
      setError("");

      try {
        const { data: profileData } = await profileApi.get();
        setProfile(profileData);

        if (!profileData.leetcode_username) {
          setLeetcodeData(null);
          return;
        }

        const [leetcodeResponse, analysisResponse] = await Promise.all([
          leetcodeApi.getProfile(profileData.leetcode_username),
          analysisApi.getWeakTopics()
        ]);

        setLeetcodeData(leetcodeResponse.data);
        setAnalysis(analysisResponse.data);
      } catch (requestError) {
        setError(requestError.response?.data?.message || "Unable to load dashboard.");
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  const generateCoachReview = async () => {
    if (!leetcodeData) {
      return;
    }

    setCoachLoading(true);
    setCoachError("");

    try {
      const payload = {
        solvedProblems: leetcodeData.totalSolved,
        contestRating: leetcodeData.contestRating,
        weakTopics: analysis.weakTopics,
        easySolved: leetcodeData.easySolved,
        mediumSolved: leetcodeData.mediumSolved,
        hardSolved: leetcodeData.hardSolved
      };

      const { data } = await aiApi.createCoachReview(payload);
      setCoachReview(data.data);
    } catch (requestError) {
      setCoachError(requestError.response?.data?.message || "Unable to generate AI review.");
    } finally {
      setCoachLoading(false);
    }
  };

  const difficultyData = leetcodeData
    ? [
        { name: "Easy", value: leetcodeData.easySolved },
        { name: "Medium", value: leetcodeData.mediumSolved },
        { name: "Hard", value: leetcodeData.hardSolved }
      ]
    : [];

  if (loading) {
    return (
      <AppShell>
        <LoadingState title="Loading dashboard" description="Pulling profile data, LeetCode stats, and trend insights." />
      </AppShell>
    );
  }

  if (error) {
    return (
      <AppShell>
        <EmptyState title="Dashboard unavailable" description={error} />
      </AppShell>
    );
  }

  if (!profile?.leetcode_username) {
    return (
      <AppShell>
        <EmptyState
          title="Add your LeetCode username to unlock analytics"
          description="Your dashboard, topic analysis, and recommendations are generated from live LeetCode profile data."
          action={
            <Link to="/profile" className="btn-primary">
              Complete profile
            </Link>
          }
        />
      </AppShell>
    );
  }

  return (
    <AppShell>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <StatsCard label="Total Solved" value={leetcodeData.totalSolved} helper="Overall accepted submissions" />
        <StatsCard label="Easy" value={leetcodeData.easySolved} helper="Foundational problem coverage" />
        <StatsCard label="Medium" value={leetcodeData.mediumSolved} helper="Core interview signal" />
        <StatsCard label="Hard" value={leetcodeData.hardSolved} helper="High-complexity wins" accent="orange" />
        <StatsCard label="Contest Rating" value={Math.round(leetcodeData.contestRating)} helper="Latest competitive rating" />
        <StatsCard label="Global Ranking" value={leetcodeData.ranking.toLocaleString()} helper="Latest public ranking" />
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-2">
        <RatingChart data={leetcodeData.contests} />
        <DifficultyPieChart data={difficultyData} />
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <ContestChart data={leetcodeData.contests} />

        <div className="panel p-5">
          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            Weak Topic Analysis
          </h3>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Current topics most likely to slow your contest and interview progress.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {analysis.weakTopics.map((topic) => (
              <span
                key={topic}
                className="rounded-full bg-accent-500/10 px-4 py-2 text-sm font-semibold text-accent-600 dark:text-orange-300"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="mt-6">
        <AiCoachPanel
          review={coachReview}
          loading={coachLoading}
          error={coachError}
          onGenerate={generateCoachReview}
          disabled={!leetcodeData}
        />
      </div>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="panel p-5">
          <div className="mb-4">
            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              Monthly Solving Activity
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Problems solved during contest windows over the last six tracked months.
            </p>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={leetcodeData.monthlyActivity}>
                <CartesianGrid strokeDasharray="3 3" stroke="#33415522" />
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Bar dataKey="solved" fill="#318bdd" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel p-5">
          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            Next best actions
          </h3>
          <div className="mt-5 space-y-4">
            <Link className="block rounded-2xl border border-slate-200 px-4 py-4 transition hover:border-brand-400 dark:border-slate-700" to="/study-plan">
              <p className="font-semibold text-slate-900 dark:text-white">Generate 30-day study plan</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Turn weak topics into a focused daily roadmap.
              </p>
            </Link>
            <Link className="block rounded-2xl border border-slate-200 px-4 py-4 transition hover:border-brand-400 dark:border-slate-700" to="/recommendations">
              <p className="font-semibold text-slate-900 dark:text-white">Open problem recommendations</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Get 10 curated LeetCode problems aligned to your profile.
              </p>
            </Link>
          </div>
        </div>
      </section>
    </AppShell>
  );
}

export default Dashboard;
