import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth.jsx";

function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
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
      await register(form);
      navigate("/", { replace: true });
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to create account.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/60 bg-white/80 shadow-panel backdrop-blur dark:border-slate-800 dark:bg-slate-900/80 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="px-8 py-10 lg:px-10 lg:py-14">
          <h1 className="font-display text-3xl font-semibold text-slate-900 dark:text-white">
            Create your ALGOTRACK AI account
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
            Secure your dashboard with JWT auth and start building a sharper interview-prep routine.
          </p>

          <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
            <input className="input" name="name" type="text" placeholder="Full name" value={form.name} onChange={handleChange} />
            <input className="input" name="email" type="email" placeholder="Email address" value={form.email} onChange={handleChange} />
            <input className="input" name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} />
            {error ? <p className="text-sm text-red-500">{error}</p> : null}
            <button type="submit" className="btn-primary w-full" disabled={submitting}>
              {submitting ? "Creating account..." : "Register"}
            </button>
          </form>

          <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">
            Already have an account?{" "}
            <Link className="font-semibold text-brand-600 dark:text-brand-300" to="/login">
              Login
            </Link>
          </p>
        </div>

        <div className="bg-slate-950 px-8 py-10 text-slate-100 lg:px-12 lg:py-14">
          <p className="text-xs uppercase tracking-[0.35em] text-brand-300">What you unlock</p>
          <div className="mt-6 space-y-5">
            <div>
              <h2 className="font-display text-2xl font-semibold">Deep performance visibility</h2>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Track solve distribution, contest movement, and momentum over time.
              </p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold">Topic-level analysis</h2>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Surface weak areas and convert them into actionable study blocks.
              </p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold">AI-guided practice planning</h2>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Generate a 30-day roadmap and targeted problem recommendations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
