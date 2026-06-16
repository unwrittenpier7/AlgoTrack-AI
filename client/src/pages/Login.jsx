import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth.jsx";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await login(form);
      navigate(location.state?.from?.pathname || "/", { replace: true });
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to sign in.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/60 bg-white/80 shadow-panel backdrop-blur dark:border-slate-800 dark:bg-slate-900/80 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="bg-hero-grid px-8 py-10 lg:px-12 lg:py-14">
          <p className="text-xs uppercase tracking-[0.35em] text-brand-700 dark:text-brand-300">
            ALGOTRACK AI
          </p>
          <h1 className="mt-5 max-w-md font-display text-4xl font-semibold leading-tight text-slate-900 dark:text-white">
            Turn your LeetCode history into a deliberate training system.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-slate-600 dark:text-slate-300">
            Visualize rating trends, expose weak topics, and generate a focused 30-day roadmap.
          </p>
        </div>

        <div className="px-8 py-10 lg:px-10 lg:py-14">
          <h2 className="font-display text-3xl font-semibold text-slate-900 dark:text-white">
            Sign in
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Access your analytics dashboard.
          </p>

          <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
            <input className="input" name="email" type="email" placeholder="Email address" value={form.email} onChange={handleChange} />
            <input className="input" name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} />
            {error ? <p className="text-sm text-red-500">{error}</p> : null}
            <button type="submit" className="btn-primary w-full" disabled={submitting}>
              {submitting ? "Signing in..." : "Login"}
            </button>
          </form>

          <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">
            New here?{" "}
            <Link className="font-semibold text-brand-600 dark:text-brand-300" to="/register">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
