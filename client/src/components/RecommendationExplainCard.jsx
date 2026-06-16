function RecommendationExplainCard({
  item,
  expanded,
  loading,
  error,
  explanation,
  onToggle,
  onExplain,
}) {
  return (
    <article className="panel p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-slate-400">{item.topic} | {item.difficulty}</p>
          <h3 className="mt-1 font-display text-xl font-semibold text-slate-900 dark:text-white">
            {item.title}
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn-secondary" onClick={expanded ? onToggle : onExplain}>
            {expanded ? "Hide explanation" : "Explain With AI"}
          </button>
          <a
            className="btn-primary"
            href={item.url}
            target="_blank"
            rel="noreferrer"
          >
            Open problem
          </a>
        </div>
      </div>

      {expanded ? (
        <div className="mt-4 rounded-2xl border border-slate-200 bg-white/60 p-4 dark:border-slate-700 dark:bg-slate-950/40">
          {loading ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">Generating explanation...</p>
          ) : error ? (
            <p className="text-sm text-red-500">{error}</p>
          ) : explanation ? (
            <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{explanation}</p>
          ) : (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Ask AI to explain why this problem matches your current profile.
            </p>
          )}
        </div>
      ) : null}
    </article>
  );
}

export default RecommendationExplainCard;
