import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import UserService from "../services/UserService";

export default function Layout({ children, isAuthenticated, onLogout }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  // We use the prop 'isAuthenticated' passed from App to reflect state changes immediately.
  const username = localStorage.getItem("username") || "";

  const handleLogout = async () => {
    // Call the parent handler to update state and clear token
    await onLogout();
    navigate("/login");
  };

  const toggleMenu = () => setIsMenuOpen((v) => !v);

  return (
    <div className="app-shell">
      <nav className="topbar">
        <div className="container topbar-inner">
          <Link to="/" className="brand">
            <span className="brand-badge">FT</span>
            freethings
          </Link>

          <div className="nav-actions">
            {isAuthenticated ? (
              <>
                <span className="avatar">
                  <span role="img" aria-label="user">
                    👤
                  </span>
                  @{username || "you"}
                </span>
                <Link to="/create" className="btn btn-primary">
                  📝 Write
                </Link>
                <button onClick={handleLogout} className="btn btn-ghost">
                  Logout
                </button>
                <button
                  className="mobile-toggle"
                  onClick={toggleMenu}
                  aria-label="Toggle navigation"
                >
                  ☰
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost">
                  Log in
                </Link>
                <Link to="/signup" className="btn btn-primary">
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>

        {isAuthenticated && (
          <div className={`mobile-menu ${isMenuOpen ? "open" : ""}`}>
            <div className="container stack">
              <Link to="/create" className="btn btn-primary">
                📝 Write a post
              </Link>
              <div className="avatar">
                <span role="img" aria-label="user">
                  👤
                </span>
                @{username || "you"}
              </div>
              <button onClick={handleLogout} className="btn btn-ghost">
                Logout
              </button>
            </div>
          </div>
        )}
      </nav>

      <main className="container page-padding">{children}</main>
    </div>
  );
}