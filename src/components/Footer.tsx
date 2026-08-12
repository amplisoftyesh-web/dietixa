import { Link } from "react-router-dom";
import "./Footer.css";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand">Dietixa</div>
          <p>
            Specially built for dietitians and nutritionists who want calmer
            client care, clearer meal planning, and a practice that runs with
            less friction.
          </p>
        </div>
        <div>
          <h4>Product</h4>
          <Link to="/features">Features</Link>
          <Link to="/pricing">Pricing</Link>
          <Link to="/app">Practice demo</Link>
        </div>
        <div>
          <h4>Company</h4>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h4>Start today</h4>
          <p>See how Dietixa fits the way you already work with clients.</p>
          <Link to="/app" className="btn btn-primary">
            Launch demo
          </Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Dietixa. Built for nutrition professionals.</span>
      </div>
    </footer>
  );
}
