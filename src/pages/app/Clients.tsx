import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { uid } from "../../data/store";
import type { Client, ClientStatus } from "../../data/store";
import { usePracticeContext } from "./PracticeContext";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  goal: "",
  status: "onboarding" as ClientStatus,
  age: 30,
  weightKg: 70,
  heightCm: 170,
  notes: "",
  lastVisit: new Date().toISOString().slice(0, 10),
  nextVisit: "",
};

export function Clients() {
  const { clients, addClient, deleteClient } = usePracticeContext();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const filtered = useMemo(() => {
    return clients.filter((c) => {
      const q = query.toLowerCase();
      const matchesQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.goal.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q);
      const matchesStatus = status === "all" || c.status === status;
      return matchesQuery && matchesStatus;
    });
  }, [clients, query, status]);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const client: Client = {
      id: uid("c"),
      ...form,
      age: Number(form.age),
      weightKg: Number(form.weightKg),
      heightCm: Number(form.heightCm),
    };
    addClient(client);
    setForm(emptyForm);
    setOpen(false);
  }

  return (
    <div>
      <header className="app-header">
        <div>
          <h1>Clients</h1>
          <p>Manage caseload profiles, goals, and visit timing.</p>
        </div>
        <button className="btn btn-primary" type="button" onClick={() => setOpen(true)}>
          New client
        </button>
      </header>

      <div className="toolbar">
        <input
          placeholder="Search by name, goal, or email"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="all">All statuses</option>
          <option value="active">Active</option>
          <option value="onboarding">Onboarding</option>
          <option value="paused">Paused</option>
        </select>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Client</th>
              <th>Goal</th>
              <th>Status</th>
              <th>Next visit</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.id}>
                <td>
                  <strong>{c.name}</strong>
                  <div style={{ color: "var(--muted)", fontSize: "0.88rem" }}>{c.email}</div>
                </td>
                <td>{c.goal}</td>
                <td>
                  <span
                    className={`badge ${
                      c.status === "active"
                        ? "badge-success"
                        : c.status === "paused"
                          ? "badge-warn"
                          : "badge-info"
                    }`}
                  >
                    {c.status}
                  </span>
                </td>
                <td>{c.nextVisit || "—"}</td>
                <td>
                  <div className="row-actions">
                    <Link to={`/app/clients/${c.id}`}>Open</Link>
                    <button
                      type="button"
                      className="danger"
                      onClick={() => {
                        if (confirm(`Remove ${c.name} from the demo caseload?`)) {
                          deleteClient(c.id);
                        }
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5}>
                  <p className="empty">No clients match your filters.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="modal-backdrop" onClick={() => setOpen(false)}>
          <form
            className="modal"
            onClick={(e) => e.stopPropagation()}
            onSubmit={onSubmit}
          >
            <h2>Add client</h2>
            <div className="form-grid">
              <div className="field full">
                <label htmlFor="c-name">Full name</label>
                <input
                  id="c-name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="c-email">Email</label>
                <input
                  id="c-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="c-phone">Phone</label>
                <input
                  id="c-phone"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
              <div className="field full">
                <label htmlFor="c-goal">Primary goal</label>
                <input
                  id="c-goal"
                  required
                  value={form.goal}
                  onChange={(e) => setForm({ ...form, goal: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="c-status">Status</label>
                <select
                  id="c-status"
                  value={form.status}
                  onChange={(e) =>
                    setForm({ ...form, status: e.target.value as ClientStatus })
                  }
                >
                  <option value="onboarding">Onboarding</option>
                  <option value="active">Active</option>
                  <option value="paused">Paused</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="c-age">Age</label>
                <input
                  id="c-age"
                  type="number"
                  min={1}
                  value={form.age}
                  onChange={(e) => setForm({ ...form, age: Number(e.target.value) })}
                />
              </div>
              <div className="field">
                <label htmlFor="c-weight">Weight (kg)</label>
                <input
                  id="c-weight"
                  type="number"
                  min={1}
                  value={form.weightKg}
                  onChange={(e) =>
                    setForm({ ...form, weightKg: Number(e.target.value) })
                  }
                />
              </div>
              <div className="field">
                <label htmlFor="c-height">Height (cm)</label>
                <input
                  id="c-height"
                  type="number"
                  min={1}
                  value={form.heightCm}
                  onChange={(e) =>
                    setForm({ ...form, heightCm: Number(e.target.value) })
                  }
                />
              </div>
              <div className="field">
                <label htmlFor="c-next">Next visit</label>
                <input
                  id="c-next"
                  type="date"
                  value={form.nextVisit}
                  onChange={(e) => setForm({ ...form, nextVisit: e.target.value })}
                />
              </div>
              <div className="field full">
                <label htmlFor="c-notes">Clinical notes</label>
                <textarea
                  id="c-notes"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                />
              </div>
            </div>
            <div className="modal-actions">
              <button type="button" className="btn btn-ghost" onClick={() => setOpen(false)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Save client
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
