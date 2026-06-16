import { useAuth } from "../context/useAuth.jsx";

function Navbar() {
  const { user, logout, theme, setTheme } = useAuth();

  return (
    <header className="panel sticky top-4 z-30 mb-6 flex items-center justify-between gap-4 px-5 py-4">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-brand-600 dark:text-brand-300">
          Performance command center
        </p>
        <h1 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
          Welcome back, {user?.name?.split(" ")[0] || "Coder"}
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          className="btn-secondary"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          {theme === "dark" ? "Light mode" : "Dark mode"}
        </button>
        <button type="button" className="btn-primary" onClick={logout}>
          Logout
        </button>
      </div>
    </header>
  );
}

export default Navbar;
