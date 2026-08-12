import { NavLink, Outlet, Link } from "react-router-dom";
import { PracticeProvider, usePracticeContext } from "./PracticeContext";
import "./AppShell.css";

function Shell() {
  const { resetDemo } = usePracticeContext();

  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <Link to="/" className="app-brand">
          <span className="brand-mark" aria-hidden="true" />
          <div>
            <strong>Dietixa</strong>
            <em>Practice demo</em>
          </div>
        </Link>
        <nav aria-label="Practice">
          <NavLink to="/app" end>
            Dashboard
          </NavLink>
          <NavLink to="/app/clients">Clients</NavLink>
          <NavLink to="/app/meal-plans">Meal plans</NavLink>
          <NavLink to="/app/appointments">Appointments</NavLink>
        </nav>
        <div className="sidebar-foot">
          <button type="button" className="btn btn-ghost" onClick={resetDemo}>
            Reset demo data
          </button>
          <Link to="/" className="back-link">
            ← Back to website
          </Link>
        </div>
      </aside>
      <div className="app-main">
        <Outlet />
      </div>
    </div>
  );
}

export function AppLayout() {
  return (
    <PracticeProvider>
      <Shell />
    </PracticeProvider>
  );
}
