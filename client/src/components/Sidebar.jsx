import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Dashboard" },
  { to: "/profile", label: "Profile" },
  { to: "/study-plan", label: "Study Plan" },
  { to: "/recommendations", label: "Recommendations" }
];

function Sidebar() {
  return (
    <aside className="panel h-fit px-4 py-5">
      <div className="mb-6 px-3">
        <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
          ALGOTRACK AI
        </p>
        <h2 className="mt-2 font-display text-2xl font-semibold text-slate-900 dark:text-white">
          Progress cockpit
        </h2>
      </div>

      <nav className="space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === "/"}
            className={({ isActive }) =>
              `block rounded-2xl px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-brand-600 text-white shadow-lg shadow-brand-600/25"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-8 rounded-2xl bg-hero-grid px-4 py-5 text-sm text-slate-700 dark:text-slate-200">
        <p className="font-semibold">Weekly focus</p>
        <p className="mt-2 leading-6">
          Keep your hardest weak topic in the first 30 minutes of each session.
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;
