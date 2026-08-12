import { Link } from "react-router-dom";
import { useState } from "react";
import "./Page.css";

const plans = [
  {
    name: "Starter",
    price: 29,
    blurb: "For independent dietitians building a focused caseload.",
    perks: [
      "Up to 40 active clients",
      "Meal plan builder",
      "Appointment calendar",
      "Email support",
    ],
  },
  {
    name: "Practice",
    price: 69,
    blurb: "For growing practices that need room and rhythm.",
    perks: [
      "Unlimited clients",
      "Advanced meal templates",
      "Visit notes & reminders",
      "Priority support",
    ],
    featured: true,
  },
  {
    name: "Clinic",
    price: 129,
    blurb: "For clinics coordinating multiple nutrition professionals.",
    perks: [
      "Everything in Practice",
      "Shared client workspace",
      "Team roles",
      "Onboarding session",
    ],
  },
];

export function Pricing() {
  const [yearly, setYearly] = useState(true);

  return (
    <div className="page">
      <section className="page-hero">
        <div className="container">
          <span className="section-label">Pricing</span>
          <h1>Simple plans for serious nutrition work</h1>
          <p>
            Start with what your practice needs today. Upgrade when your caseload
            asks for more room.
          </p>
          <div className="billing-toggle" role="group" aria-label="Billing period">
            <button
              className={!yearly ? "active" : undefined}
              onClick={() => setYearly(false)}
              type="button"
            >
              Monthly
            </button>
            <button
              className={yearly ? "active" : undefined}
              onClick={() => setYearly(true)}
              type="button"
            >
              Yearly <em>save 20%</em>
            </button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container pricing-grid">
          {plans.map((plan) => {
            const price = yearly ? Math.round(plan.price * 0.8) : plan.price;
            return (
              <article
                key={plan.name}
                className={`price-plan ${plan.featured ? "featured" : ""}`}
              >
                {plan.featured && <span className="plan-flag">Most chosen</span>}
                <h2>{plan.name}</h2>
                <p className="plan-blurb">{plan.blurb}</p>
                <div className="plan-price">
                  <strong>${price}</strong>
                  <span>/ month</span>
                </div>
                <ul>
                  {plan.perks.map((perk) => (
                    <li key={perk}>{perk}</li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={`btn ${plan.featured ? "btn-primary" : "btn-dark"}`}
                >
                  Talk to us
                </Link>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
