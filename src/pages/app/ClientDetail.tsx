import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { bmi } from "../../data/store";
import type { ClientStatus } from "../../data/store";
import { usePracticeContext } from "./PracticeContext";

export function ClientDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { clients, mealPlans, appointments, updateClient, deleteClient } =
    usePracticeContext();
  const client = clients.find((c) => c.id === id);
  const [editing, setEditing] = useState(false);

  if (!client) {
    return (
      <div>
        <h1>Client not found</h1>
        <Link to="/app/clients" className="btn btn-dark">
          Back to clients
        </Link>
      </div>
    );
  }

  const plans = mealPlans.filter((m) => m.clientId === client.id);
  const visits = appointments
    .filter((a) => a.clientId === client.id)
    .sort((a, b) => b.date.localeCompare(a.date));

  function onSave(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    updateClient(client!.id, {
      name: String(data.get("name") || client!.name),
      email: String(data.get("email") || client!.email),
      phone: String(data.get("phone") || client!.phone),
      goal: String(data.get("goal") || client!.goal),
      status: String(data.get("status") || client!.status) as ClientStatus,
      age: Number(data.get("age") || client!.age),
      weightKg: Number(data.get("weightKg") || client!.weightKg),
      heightCm: Number(data.get("heightCm") || client!.heightCm),
      notes: String(data.get("notes") || ""),
      nextVisit: String(data.get("nextVisit") || ""),
    });
    setEditing(false);
  }

  return (
    <div>
      <header className="app-header">
        <div>
          <p style={{ color: "var(--muted)", marginBottom: "0.35rem" }}>
            <Link to="/app/clients">Clients</Link> / {client.name}
          </p>
          <h1>{client.name}</h1>
          <p>{client.goal}</p>
        </div>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          <button className="btn btn-ghost" type="button" onClick={() => setEditing(true)}>
            Edit profile
          </button>
          <button
            className="btn btn-dark"
            type="button"
            onClick={() => {
              if (confirm(`Delete ${client.name}?`)) {
                deleteClient(client.id);
                navigate("/app/clients");
              }
            }}
          >
            Delete
          </button>
        </div>
      </header>

      <div className="detail-grid">
        <section className="panel">
          <h2>Profile</h2>
          <dl className="kv">
            <div>
              <dt>Email</dt>
              <dd>{client.email}</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>{client.phone || "—"}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>
                <span className="badge badge-success">{client.status}</span>
              </dd>
            </div>
            <div>
              <dt>Age</dt>
              <dd>{client.age}</dd>
            </div>
            <div>
              <dt>Weight / Height</dt>
              <dd>
                {client.weightKg} kg · {client.heightCm} cm
              </dd>
            </div>
            <div>
              <dt>BMI</dt>
              <dd>{bmi(client.weightKg, client.heightCm)}</dd>
            </div>
            <div>
              <dt>Last visit</dt>
              <dd>{client.lastVisit || "—"}</dd>
            </div>
            <div>
              <dt>Next visit</dt>
              <dd>{client.nextVisit || "—"}</dd>
            </div>
          </dl>
          <div style={{ marginTop: "1rem" }}>
            <h2>Notes</h2>
            <p style={{ color: "var(--muted)" }}>{client.notes || "No notes yet."}</p>
          </div>
        </section>

        <div style={{ display: "grid", gap: "1rem" }}>
          <section className="panel">
            <h2>Meal plans</h2>
            {plans.length === 0 ? (
              <p className="empty">No plans linked yet.</p>
            ) : (
              plans.map((p) => (
                <div className="list-row" key={p.id}>
                  <div>
                    <strong>{p.title}</strong>
                    <span>
                      {p.caloriesTarget} kcal · {p.days} days
                    </span>
                  </div>
                  <span className="badge badge-info">{p.focus}</span>
                </div>
              ))
            )}
          </section>

          <section className="panel">
            <h2>Appointments</h2>
            {visits.length === 0 ? (
              <p className="empty">No appointments yet.</p>
            ) : (
              visits.map((a) => (
                <div className="list-row" key={a.id}>
                  <div>
                    <strong>{a.type}</strong>
                    <span>
                      {a.date} at {a.time}
                    </span>
                  </div>
                  <span className="badge">{a.status}</span>
                </div>
              ))
            )}
          </section>
        </div>
      </div>

      {editing && (
        <div className="modal-backdrop" onClick={() => setEditing(false)}>
          <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={onSave}>
            <h2>Edit {client.name}</h2>
            <div className="form-grid">
              <div className="field full">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" defaultValue={client.name} required />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" defaultValue={client.email} required />
              </div>
              <div className="field">
                <label htmlFor="phone">Phone</label>
                <input id="phone" name="phone" defaultValue={client.phone} />
              </div>
              <div className="field full">
                <label htmlFor="goal">Goal</label>
                <input id="goal" name="goal" defaultValue={client.goal} required />
              </div>
              <div className="field">
                <label htmlFor="status">Status</label>
                <select id="status" name="status" defaultValue={client.status}>
                  <option value="onboarding">Onboarding</option>
                  <option value="active">Active</option>
                  <option value="paused">Paused</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="age">Age</label>
                <input id="age" name="age" type="number" defaultValue={client.age} />
              </div>
              <div className="field">
                <label htmlFor="weightKg">Weight (kg)</label>
                <input
                  id="weightKg"
                  name="weightKg"
                  type="number"
                  defaultValue={client.weightKg}
                />
              </div>
              <div className="field">
                <label htmlFor="heightCm">Height (cm)</label>
                <input
                  id="heightCm"
                  name="heightCm"
                  type="number"
                  defaultValue={client.heightCm}
                />
              </div>
              <div className="field">
                <label htmlFor="nextVisit">Next visit</label>
                <input
                  id="nextVisit"
                  name="nextVisit"
                  type="date"
                  defaultValue={client.nextVisit}
                />
              </div>
              <div className="field full">
                <label htmlFor="notes">Notes</label>
                <textarea id="notes" name="notes" defaultValue={client.notes} />
              </div>
            </div>
            <div className="modal-actions">
              <button type="button" className="btn btn-ghost" onClick={() => setEditing(false)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Save changes
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
