function LoadingState({ title = "Loading", description = "Please wait while we prepare your data." }) {
  return (
    <div className="panel flex min-h-[240px] items-center justify-center px-6 py-10 text-center">
      <div>
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-brand-200 border-t-brand-600" />
        <h3 className="mt-5 font-display text-xl font-semibold text-slate-900 dark:text-white">
          {title}
        </h3>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{description}</p>
      </div>
    </div>
  );
}

export default LoadingState;
