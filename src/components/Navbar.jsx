import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { useLanguage } from "../Languagecontext";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { language, setLanguage } = useLanguage();
  const { isLoggedIn, logout, loading } = useAuth();

  const navigate = useNavigate();

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleLogout() {
    logout();
    closeMenu();
    navigate("/", { replace: true });
  }

  const navLinkClass = ({ isActive }) =>
    isActive ? "nav-link active" : "nav-link";

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="navbar-container">
        {/* Brand */}
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <span className="brand-icon" aria-hidden="true">🌱</span>
          <span>
            Farm<span className="brand-highlight">Orbit</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <div className={`navbar-menu ${menuOpen ? "menu-open" : ""}`}>
          <div className="navbar-links">
            <NavLink to="/" end className={navLinkClass} onClick={closeMenu}>
              Home
            </NavLink>
            <NavLink to="/farmer" className={navLinkClass} onClick={closeMenu}>
              Farmer Dashboard
            </NavLink>
            <NavLink to="/my-crops" className={navLinkClass} onClick={closeMenu}>
              My Crops
            </NavLink>
            <NavLink to="/add-crop" className={navLinkClass} onClick={closeMenu}>
              Add Crop
            </NavLink>
            <NavLink to="/weather" className={navLinkClass} onClick={closeMenu}>
              Weather
            </NavLink>
            <NavLink
              to="/crop-recommendation"
              className={navLinkClass}
              onClick={closeMenu}
            >
              Crop Recommendations
            </NavLink>
          </div>

          <div className="navbar-right">
            {/* Language Selector */}
            <select
              className="language-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              aria-label="Select language"
            >
              <option value="en">English</option>
              <option value="hi">हिन्दी</option>
              <option value="pa">ਪੰਜਾਬੀ</option>
            </select>

            {/* Authentication Buttons */}
            <div className="navbar-actions">
              {!loading &&
                (isLoggedIn ? (
                  <>
                    <NavLink
                      to="/farmer/profile"
                      className={({ isActive }) =>
                        isActive ? "nav-profile active" : "nav-profile"
                      }
                      onClick={closeMenu}
                    >
                      <i className="bi bi-person-circle" aria-hidden="true" />
                      <span>Profile</span>
                    </NavLink>

                    <button
                      type="button"
                      className="nav-logout"
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="nav-login"
                      onClick={closeMenu}
                    >
                      Log in
                    </Link>

                    <Link
                      to="/register"
                      className="nav-register"
                      onClick={closeMenu}
                    >
                      Register
                    </Link>
                  </>
                ))}
            </div>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
