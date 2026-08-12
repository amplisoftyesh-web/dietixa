import { useState } from "react";
import type { FormEvent } from "react";
import "./Page.css";

export function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    practice: "",
    message: "",
  });

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const leads = JSON.parse(localStorage.getItem("dietixa_leads") || "[]");
    leads.unshift({ ...form, at: new Date().toISOString() });
    localStorage.setItem("dietixa_leads", JSON.stringify(leads));
    setSent(true);
    setForm({ name: "", email: "", practice: "", message: "" });
  }

  return (
    <div className="page">
      <section className="page-hero">
        <div className="container">
          <span className="section-label">Contact</span>
          <h1>Tell us about your practice</h1>
          <p>
            Whether you are solo or running a clinic, we would love to hear how
            Dietixa can support your clients.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-aside">
            <h2>We reply within one business day</h2>
            <p>
              Share your caseload size, specialty focus, or questions about the
              demo — our team will follow up personally.
            </p>
            <ul>
              <li>hello@dietixa.app</li>
              <li>Practice demos available daily</li>
              <li>Onboarding included on Clinic plans</li>
            </ul>
          </div>

          {sent ? (
            <div className="contact-success" role="status">
              <h2>Message received</h2>
              <p>
                Thank you. A Dietixa specialist will reach out shortly. You can
                also explore the live practice demo while you wait.
              </p>
              <button className="btn btn-dark" type="button" onClick={() => setSent(false)}>
                Send another message
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={onSubmit}>
              <div className="field">
                <label htmlFor="name">Full name</label>
                <input
                  id="name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="practice">Practice / clinic name</label>
                <input
                  id="practice"
                  value={form.practice}
                  onChange={(e) => setForm({ ...form, practice: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="message">How can we help?</label>
                <textarea
                  id="message"
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>
              <button className="btn btn-primary" type="submit">
                Send message
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
