
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-about">
          <Link to="/" className="footer-logo">
            🌱 FarmOrbit
          </Link>

          <p>
            Empowering agriculture through accessible technology,
            useful information and smarter farming solutions.
          </p>
        </div>

        <div className="footer-links">
          <h4>Explore</h4>
          <a href="/#home">Home</a>
          <a href="/#features">Our Features</a>
          <a href="/#about">About Us</a>
        </div>

        <div className="footer-links">
          <h4>Get Started</h4>
          <Link to="/login">Login</Link>
          <Link to="/register">Create Account</Link>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} FarmOrbit.
          Built with care for a better agricultural future.
        </p>
      </div>

    </footer>
  );
}

export default Footer;
