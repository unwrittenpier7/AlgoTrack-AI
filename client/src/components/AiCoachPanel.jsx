function AiCoachPanel({ review, loading, error, onGenerate, disabled }) {
  return (
    <section className="panel p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-brand-600 dark:text-brand-300">
            AI Performance Coach
          </p>
          <h3 className="mt-2 font-display text-xl font-semibold text-slate-900 dark:text-white">
            OpenRouter-powered review of your current trajectory
          </h3>
        </div>
        <button type="button" className="btn-primary" onClick={onGenerate} disabled={disabled || loading}>
          {loading ? "Generating..." : "Generate AI Review"}
        </button>
      </div>

      {error ? <p className="mt-4 text-sm text-red-500">{error}</p> : null}

      {review ? (
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white/60 p-4 dark:border-slate-700 dark:bg-slate-950/40">
            <h4 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">
              Summary
            </h4>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
              {review.summary}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white/60 p-4 dark:border-slate-700 dark:bg-slate-950/40">
            <h4 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">
              Recommendations
            </h4>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
              {review.recommendations.map((item) => (
                <li key={item}>- {item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white/60 p-4 dark:border-slate-700 dark:bg-slate-950/40">
            <h4 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">
              Strengths
            </h4>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
              {review.strengths.map((item) => (
                <li key={item}>- {item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white/60 p-4 dark:border-slate-700 dark:bg-slate-950/40">
            <h4 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">
              Weaknesses
            </h4>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
              {review.weaknesses.map((item) => (
                <li key={item}>- {item}</li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <p className="mt-4 text-sm leading-6 text-slate-500 dark:text-slate-400">
          Generate an AI review to surface strengths, weaknesses, and the next highest-value improvement areas.
        </p>
      )}
    </section>
  );
}

export default AiCoachPanel;
