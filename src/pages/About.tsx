import { Link } from "react-router-dom";
import "./Page.css";

export function About() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="container">
          <span className="section-label">About</span>
          <h1>Dietixa exists for the craft of nutrition care</h1>
          <p>
            We build software for dietitians and nutritionists — not generic
            clinic tools stretched to fit meal plans.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container about-grid">
          <article>
            <h2>Made for the consult room</h2>
            <p>
              Nutrition care is conversational, iterative, and deeply personal.
              Dietixa keeps client context, dietary strategy, and follow-up
              timing in one thread so you never rebuild the story from scratch.
            </p>
          </article>
          <article>
            <h2>Calm by design</h2>
            <p>
              Your attention belongs with the person in front of you. The product
              interface stays quiet, structured, and purposeful — helping you
              move from intake to plan to visit without noise.
            </p>
          </article>
          <article>
            <h2>Specially built, not bolted on</h2>
            <p>
              From BMI-aware profiles to meal macros and appointment types that
              match nutrition workflows, every surface is shaped around how
              dietitians and nutritionists actually practice.
            </p>
          </article>
        </div>
      </section>

      <section className="section page-cta">
        <div className="container">
          <h2>Ready to see Dietixa with sample clients?</h2>
          <Link to="/app" className="btn btn-primary">
            Launch the demo
          </Link>
        </div>
      </section>
    </div>
  );
}
