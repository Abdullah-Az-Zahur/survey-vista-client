import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="site-footer">
    <div className="footer-content">
      <div className="footer-brand">
        <Link to="/" className="brand-lockup">
          <span className="brand-mark">S</span>
          <span>Survey Vista</span>
        </Link>
        <p>
          A space for better questions, honest feedback, and decisions shaped
          by the people they affect.
        </p>
      </div>
      <nav className="footer-column" aria-label="Explore">
        <h3>Explore</h3>
        <Link to="/allSurveys">Browse surveys</Link>
        <Link to="/pricing">Pro membership</Link>
        <Link to="/signup">Create an account</Link>
      </nav>
      <div className="footer-column">
        <h3>Get in touch</h3>
        <p>Have a question or suggestion? We would love to hear from you.</p>
        <a href="mailto:hello@surveyvista.app">hello@surveyvista.app</a>
      </div>
    </div>
    <div className="footer-bottom">
      <span>© {new Date().getFullYear()} Survey Vista. All rights reserved.</span>
      <span>Built for better conversations.</span>
    </div>
  </footer>
);

export default Footer;
