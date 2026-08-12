import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";
import "./Home.css";

const pillars = [
  {
    title: "Client care, organized",
    text: "Profiles, goals, notes, and visit history stay linked — so you walk into every session prepared.",
  },
  {
    title: "Meal plans that stick",
    text: "Build calorie-aware plans around real preferences, then refine them as clients progress.",
  },
  {
    title: "A calmer schedule",
    text: "Appointments, follow-ups, and check-ins live beside the clinical context that matters.",
  },
];

const steps = [
  {
    n: "01",
    title: "Add your clients",
    text: "Capture goals, measurements, and dietary notes in a clean profile.",
  },
  {
    n: "02",
    title: "Design the plan",
    text: "Compose meals with targets for energy and macros that fit their life.",
  },
  {
    n: "03",
    title: "Guide the journey",
    text: "Keep visits scheduled and progress visible without switching tools.",
  },
];

function useSectionReveal() {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const items = root.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -30px 0px" },
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return ref;
}

export function Home() {
  const pillarsRef = useSectionReveal();
  const howRef = useSectionReveal();
  const ctaRef = useSectionReveal();

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-media" aria-hidden="true">
          <div className="hero-wash" />
          <div className="hero-grain" />
          <div className="hero-orb hero-orb-a" />
          <div className="hero-orb hero-orb-b" />
          <svg className="hero-illustration" viewBox="0 0 800 900" fill="none">
            <defs>
              <linearGradient id="plate" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#d5e6dc" />
                <stop offset="100%" stopColor="#7fa894" />
              </linearGradient>
              <linearGradient id="leafG" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#c5df6d" />
                <stop offset="100%" stopColor="#8faa3a" />
              </linearGradient>
            </defs>
            <ellipse cx="420" cy="520" rx="260" ry="70" fill="rgba(10,44,42,0.35)" />
            <circle cx="420" cy="430" r="210" fill="url(#plate)" opacity="0.95" />
            <circle cx="420" cy="430" r="168" fill="#f4f7f2" opacity="0.92" />
            <path
              d="M340 390c20-70 70-110 120-120-10 55-40 105-90 140-12 8-26 4-30-20z"
              fill="url(#leafG)"
            />
            <path
              d="M470 360c35-20 85-15 120 20-45 15-85 45-110 90-8 14-28 12-28-8 0-35 6-70 18-102z"
              fill="#5f8f78"
            />
            <circle cx="390" cy="470" r="34" fill="#c46b4a" opacity="0.9" />
            <circle cx="455" cy="490" r="28" fill="#d4a35a" />
            <circle cx="500" cy="450" r="22" fill="#6b9e78" />
            <path
              d="M300 520c40 10 80 8 120-10 30 25 70 35 110 28"
              stroke="#0f3d3a"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.35"
            />
            <rect
              x="120"
              y="180"
              width="180"
              height="220"
              rx="28"
              fill="rgba(244,247,242,0.12)"
              stroke="rgba(244,247,242,0.25)"
            />
            <rect x="140" y="210" width="100" height="12" rx="6" fill="rgba(184,212,90,0.85)" />
            <rect x="140" y="238" width="140" height="8" rx="4" fill="rgba(244,247,242,0.35)" />
            <rect x="140" y="258" width="120" height="8" rx="4" fill="rgba(244,247,242,0.25)" />
            <rect x="140" y="290" width="60" height="60" rx="14" fill="rgba(184,212,90,0.3)" />
            <rect x="214" y="290" width="60" height="60" rx="14" fill="rgba(244,247,242,0.12)" />
          </svg>
        </div>

        <div className="container-wide hero-content">
          <h1 className="hero-brand">Dietixa</h1>
          <p className="hero-tagline">
            Specially built for dietitians and nutritionists
          </p>
          <p className="hero-support">
            Run your practice from one calm workspace — clients, meal plans, and
            appointments without the spreadsheet scramble.
          </p>
          <div className="hero-actions">
            <Link to="/app" className="btn btn-primary">
              Try the practice demo
            </Link>
            <Link to="/features" className="btn btn-secondary">
              Explore features
            </Link>
          </div>
        </div>
      </section>

      <section className="section pillars-section" ref={pillarsRef}>
        <div className="container">
          <div className="reveal">
            <span className="section-label">Why Dietixa</span>
            <h2 className="section-title">
              Software shaped around clinical nutrition work
            </h2>
            <p className="section-lead">
              Built for the rhythm of consults, follow-ups, and the quiet detail
              that makes nutrition care personal.
            </p>
          </div>
          <div className="pillars">
            {pillars.map((item, i) => (
              <article
                key={item.title}
                className={`pillar reveal reveal-delay-${i + 1}`}
              >
                <span className="pillar-index">0{i + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section how-section" ref={howRef}>
        <div className="container how-grid">
          <div className="how-copy reveal">
            <span className="section-label">How it works</span>
            <h2 className="section-title">
              Three steps from intake to follow-through
            </h2>
            <p className="section-lead">
              Dietixa keeps the clinical thread intact so you spend less time
              hunting notes and more time guiding clients.
            </p>
            <Link to="/app" className="btn btn-dark">
              Open live demo
            </Link>
          </div>
          <ol className="how-steps">
            {steps.map((step, i) => (
              <li key={step.n} className={`reveal reveal-delay-${i + 1}`}>
                <span>{step.n}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section cta-section" ref={ctaRef}>
        <div className="container cta-panel reveal">
          <h2>Give your nutrition practice a quieter home base</h2>
          <p>
            Explore a working demo with sample clients, meal plans, and a
            schedule you can edit instantly.
          </p>
          <div className="cta-actions">
            <Link to="/app" className="btn btn-primary">
              Launch Dietixa demo
            </Link>
            <Link to="/pricing" className="btn btn-ghost">
              View pricing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
