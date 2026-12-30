import React from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar({ watchlistCount, darkMode, onToggleTheme }) {
  return (
    <header className="navbar">
      <Link to="/" className="brand-mark" aria-label="Home">
        <span className="brand-icon" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <rect
              x="3"
              y="4"
              width="18"
              height="16"
              rx="3"
              stroke="currentColor"
              strokeWidth="2.2"
            />
            <path d="M10 9L15 12L10 15V9Z" fill="currentColor" />
          </svg>
        </span>
        <span className="brand-text">Movie App</span>
      </Link>

      <nav className="nav-links">
        <NavLink to="/" end className="nav-link">
          Home
        </NavLink>
        <NavLink to="/trending" className="nav-link">
          Trending
        </NavLink>
        <NavLink to="/categories" className="nav-link">
          Categories
        </NavLink>
        <NavLink to="/watchlist" className="nav-link">
          Watchlist ({watchlistCount})
        </NavLink>
      </nav>

      <button
        type="button"
        className="theme-btn"
        onClick={onToggleTheme}
        aria-label="Toggle theme"
        title="Toggle Light/Dark Mode"
      >
        {darkMode ? '☀️' : '🌙'}
      </button>
    </header>
  );
}