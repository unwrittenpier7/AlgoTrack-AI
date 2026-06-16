function StudyPlanCard({ item }) {
  return (
    <div className="panel-muted p-5">
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand-700 dark:bg-brand-900/40 dark:text-brand-300">
          Day {item.day}
        </span>
        <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
          {item.focus}
        </span>
      </div>
      <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
        {item.tasks.map((task) => (
          <li key={task}>- {task}</li>
        ))}
      </ul>
    </div>
  );
}

export default StudyPlanCard;
