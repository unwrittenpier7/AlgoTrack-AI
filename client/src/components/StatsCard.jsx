function StatsCard({ label, value, helper, accent = "brand" }) {
  const accentClass =
    accent === "orange"
      ? "from-accent-500/15 to-accent-600/5"
      : "from-brand-500/15 to-brand-700/5";

  return (
    <div className={`panel-muted bg-gradient-to-br ${accentClass} p-5`}>
      <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-4 font-display text-3xl font-semibold text-slate-900 dark:text-white">
        {value}
      </p>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{helper}</p>
    </div>
  );
}

export default StatsCard;
