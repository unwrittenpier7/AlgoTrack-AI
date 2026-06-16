import Navbar from "./Navbar.jsx";
import Sidebar from "./Sidebar.jsx";

function AppShell({ children }) {
  return (
    <div className="min-h-screen px-4 py-4 md:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <Sidebar />
        <main>
          <Navbar />
          {children}
        </main>
      </div>
    </div>
  );
}

export default AppShell;
