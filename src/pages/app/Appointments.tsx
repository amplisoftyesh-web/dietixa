import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { uid } from "../../data/store";
import type { Appointment } from "../../data/store";
import { usePracticeContext } from "./PracticeContext";

export function Appointments() {
  const { clients, appointments, addAppointment, updateAppointment } =
    usePracticeContext();
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("scheduled");

  const clientName = useMemo(() => {
    const map = Object.fromEntries(clients.map((c) => [c.id, c.name]));
    return (id: string) => map[id] ?? "Unknown";
  }, [clients]);

  const rows = appointments
    .filter((a) => filter === "all" || a.status === filter)
    .sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const appt: Appointment = {
      id: uid("a"),
      clientId: String(data.get("clientId")),
      date: String(data.get("date")),
      time: String(data.get("time")),
      type: String(data.get("type")) as Appointment["type"],
      notes: String(data.get("notes") || ""),
      status: "scheduled",
    };
    addAppointment(appt);
    setOpen(false);
  }

  return (
    <div>
      <header className="app-header">
        <div>
          <h1>Appointments</h1>
          <p>Schedule consults and keep follow-ups on track.</p>
        </div>
        <button
          className="btn btn-primary"
          type="button"
          onClick={() => setOpen(true)}
          disabled={clients.length === 0}
        >
          Schedule visit
        </button>
      </header>

      <div className="toolbar">
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="scheduled">Scheduled</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
          <option value="all">All</option>
        </select>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Client</th>
              <th>Type</th>
              <th>When</th>
              <th>Notes</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {rows.map((a) => (
              <tr key={a.id}>
                <td>
                  <strong>{clientName(a.clientId)}</strong>
                </td>
                <td>{a.type}</td>
                <td>
                  {a.date} · {a.time}
                </td>
                <td style={{ whiteSpace: "normal", maxWidth: 260 }}>{a.notes || "—"}</td>
                <td>
                  <span
                    className={`badge ${
                      a.status === "scheduled"
                        ? "badge-info"
                        : a.status === "completed"
                          ? "badge-success"
                          : "badge-warn"
                    }`}
                  >
                    {a.status}
                  </span>
                </td>
                <td>
                  <div className="row-actions">
                    {a.status === "scheduled" && (
                      <>
                        <button
                          type="button"
                          onClick={() => updateAppointment(a.id, { status: "completed" })}
                        >
                          Complete
                        </button>
                        <button
                          type="button"
                          className="danger"
                          onClick={() => updateAppointment(a.id, { status: "cancelled" })}
                        >
                          Cancel
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={6}>
                  <p className="empty">No appointments in this view.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="modal-backdrop" onClick={() => setOpen(false)}>
          <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={onSubmit}>
            <h2>Schedule appointment</h2>
            <div className="form-grid">
              <div className="field full">
                <label htmlFor="clientId">Client</label>
                <select id="clientId" name="clientId" required defaultValue={clients[0]?.id}>
                  {clients.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="date">Date</label>
                <input id="date" name="date" type="date" required />
              </div>
              <div className="field">
                <label htmlFor="time">Time</label>
                <input id="time" name="time" type="time" required defaultValue="10:00" />
              </div>
              <div className="field full">
                <label htmlFor="type">Visit type</label>
                <select id="type" name="type" defaultValue="Follow-up">
                  <option>Initial consult</option>
                  <option>Follow-up</option>
                  <option>Meal review</option>
                  <option>Check-in</option>
                </select>
              </div>
              <div className="field full">
                <label htmlFor="notes">Notes</label>
                <textarea id="notes" name="notes" />
              </div>
            </div>
            <div className="modal-actions">
              <button type="button" className="btn btn-ghost" onClick={() => setOpen(false)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Save appointment
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
