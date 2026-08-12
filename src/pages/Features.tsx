import { Link } from "react-router-dom";
import "./Page.css";

const features = [
  {
    title: "Client profiles that remember",
    text: "Store goals, measurements, allergies, and session notes in one living record for every client.",
  },
  {
    title: "Meal planning with intent",
    text: "Create calorie and macro-aware plans, attach them to clients, and iterate as needs change.",
  },
  {
    title: "Appointment clarity",
    text: "Schedule consults, follow-ups, and meal reviews with context that travels with the visit.",
  },
  {
    title: "Practice dashboard",
    text: "See active clients, upcoming visits, and plan updates at a glance when your day begins.",
  },
  {
    title: "Progress-ready notes",
    text: "Keep clinical observations close to the plan so follow-ups start from the last real conversation.",
  },
  {
    title: "Built for solo & small teams",
    text: "Whether you practice alone or with a small clinic, Dietixa stays focused on nutrition work.",
  },
];

export function Features() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="container">
          <span className="section-label">Features</span>
          <h1>Everything a nutrition practice needs to stay coherent</h1>
          <p>
            Dietixa connects clients, meal plans, and appointments so your
            clinical story never fragments across tools.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container feature-list">
          {features.map((f, i) => (
            <article key={f.title} className="feature-row">
              <span>0{i + 1}</span>
              <div>
                <h2>{f.title}</h2>
                <p>{f.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section page-cta">
        <div className="container">
          <h2>See the workflow in the live demo</h2>
          <p>Add clients, craft meal plans, and manage visits in a working practice space.</p>
          <Link to="/app" className="btn btn-primary">
            Open practice demo
          </Link>
        </div>
      </section>
    </div>
  );
}
