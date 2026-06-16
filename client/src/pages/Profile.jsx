import { useEffect, useState } from "react";
import AppShell from "../components/AppShell.jsx";
import EmptyState from "../components/EmptyState.jsx";
import LoadingState from "../components/LoadingState.jsx";
import { useAuth } from "../context/useAuth.jsx";
import { profileApi } from "../services/api.js";

function Profile() {
  const { refreshUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    leetcode_username: ""
  });

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const { data } = await profileApi.get();
        setForm({
          name: data.name || "",
          leetcode_username: data.leetcode_username || ""
        });
      } catch (requestError) {
        setError(requestError.response?.data?.message || "Unable to load profile.");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");

    try {
      const { data } = await profileApi.update(form);
      await refreshUser();
      setForm({
        name: data.profile.name || "",
        leetcode_username: data.profile.leetcode_username || ""
      });
      setMessage(
        data.syncError
          ? `Profile saved, but LeetCode sync failed: ${data.syncError}`
          : "Profile updated successfully. LeetCode sync has been refreshed."
      );
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to update profile.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppShell>
      {loading ? (
        <LoadingState title="Loading profile" description="Fetching your account and LeetCode settings." />
      ) : error && !form.name ? (
        <EmptyState title="Profile unavailable" description={error} />
      ) : (
        <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <div className="panel p-6">
            <p className="text-xs uppercase tracking-[0.35em] text-brand-600 dark:text-brand-300">
              Account settings
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-slate-900 dark:text-white">
              Connect your profile
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">
              Add your LeetCode username so ALGOTRACK AI can sync performance metrics, contest history, and study recommendations.
            </p>
          </div>

          <form className="panel p-6" onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-600 dark:text-slate-300">
                  Full name
                </label>
                <input className="input" name="name" value={form.name} onChange={handleChange} />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-600 dark:text-slate-300">
                  LeetCode username
                </label>
                <input
                  className="input"
                  name="leetcode_username"
                  placeholder="e.g. neetcode"
                  value={form.leetcode_username}
                  onChange={handleChange}
                />
              </div>
            </div>

            {message ? <p className="mt-4 text-sm text-emerald-500">{message}</p> : null}
            {error ? <p className="mt-4 text-sm text-red-500">{error}</p> : null}

            <button type="submit" className="btn-primary mt-6" disabled={saving}>
              {saving ? "Saving changes..." : "Save profile"}
            </button>
          </form>
        </div>
      )}
    </AppShell>
  );
}

export default Profile;
