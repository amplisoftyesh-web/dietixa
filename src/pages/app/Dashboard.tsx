import { Link } from "react-router-dom";
import { usePracticeContext } from "./PracticeContext";

export function Dashboard() {
  const { clients, mealPlans, appointments } = usePracticeContext();
  const active = clients.filter((c) => c.status === "active").length;
  const upcoming = appointments
    .filter((a) => a.status === "scheduled")
    .sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`))
    .slice(0, 5);

  const clientName = (id: string) =>
    clients.find((c) => c.id === id)?.name ?? "Unknown client";

  return (
    <div>
      <header className="app-header">
        <div>
          <h1>Practice dashboard</h1>
          <p>Your nutrition caseload at a glance.</p>
        </div>
        <Link to="/app/clients" className="btn btn-primary">
          Add client
        </Link>
      </header>

      <div className="stat-row">
        <div className="stat">
          <span>Total clients</span>
          <strong>{clients.length}</strong>
        </div>
        <div className="stat">
          <span>Active</span>
          <strong>{active}</strong>
        </div>
        <div className="stat">
          <span>Meal plans</span>
          <strong>{mealPlans.length}</strong>
        </div>
        <div className="stat">
          <span>Upcoming visits</span>
          <strong>{upcoming.length}</strong>
        </div>
      </div>

      <div className="dash-grid">
        <section className="panel">
          <h2>Upcoming appointments</h2>
          {upcoming.length === 0 ? (
            <p className="empty">No scheduled visits yet.</p>
          ) : (
            upcoming.map((a) => (
              <div className="list-row" key={a.id}>
                <div>
                  <strong>{clientName(a.clientId)}</strong>
                  <span>
                    {a.type} · {a.date} at {a.time}
                  </span>
                </div>
                <span className="badge badge-info">{a.status}</span>
              </div>
            ))
          )}
        </section>

        <section className="panel">
          <h2>Recent meal plans</h2>
          {mealPlans.slice(0, 5).map((m) => (
            <div className="list-row" key={m.id}>
              <div>
                <strong>{m.title}</strong>
                <span>
                  {clientName(m.clientId)} · {m.caloriesTarget} kcal · {m.days} days
                </span>
              </div>
              <span className="badge badge-success">{m.focus}</span>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
