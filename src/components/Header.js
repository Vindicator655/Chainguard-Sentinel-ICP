import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header>
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <Link to="/">
              <div className="logo-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <div className="logo-text">ChainGuard Sentinel</div>
            </Link>
          </div>
          <nav className="nav-links">
            <Link to="/">Blockchain</Link>
            <Link to="/">Process</Link>
            <Link to="/features">Features</Link>
            <Link to="/pricing">Pricing</Link>
            <Link to="/demo">Demo</Link>
            <Link to="/scan">
              Scan dApps <span className="notification-badge">3</span>
            </Link>
          </nav>
          <div className="auth-buttons">
            <Link className="auth-btn signin-btn" to="/signin">Sign In</Link>
            <Link className="auth-btn signup-btn" to="/signup">Sign Up</Link>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;