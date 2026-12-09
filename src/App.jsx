import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, NavLink } from 'react-router-dom';
import Home from './components/Home';
import MovieDetails from './components/MovieDetails';
import Trending from './components/Trending';
import Categories from './components/Categories';
import Watchlist from './components/WatchList';
import './App.css';

export default function App() {
  const [watchlist, setWatchlist] = useState(() => {
    const saved = localStorage.getItem('movieflix_watchlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('movieflix_theme') === 'dark';
  });

  useEffect(() => {
    localStorage.setItem('movieflix_watchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  useEffect(() => {
    localStorage.setItem('movieflix_theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const toggleWatchlist = (movie) => {
    if (!movie || !movie.imdbID) return;
    setWatchlist((prev) => {
      const exists = prev.some((item) => item.imdbID === movie.imdbID);
      if (exists) {
        return prev.filter((item) => item.imdbID !== movie.imdbID);
      }
      return [
        {
          imdbID: movie.imdbID,
          Title: movie.Title,
          Year: movie.Year,
          Poster: movie.Poster,
        },
        ...prev,
      ];
    });
  };

  const isInWatchlist = (imdbID) => {
    return watchlist.some((item) => item.imdbID === imdbID);
  };

  return (
    <Router>
      <div className={`app-shell ${darkMode ? 'dark-mode' : ''}`}>
        <nav className="navbar">
          <Link to="/" className="brand-logo">
            MovieFlix
          </Link>

          <div className="nav-links">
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
              Watchlist ({watchlist.length})
            </NavLink>
          </div>

          <button
            type="button"
            className="theme-btn"
            onClick={() => setDarkMode((prev) => !prev)}
          >
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </nav>

        <main className="page-main">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  toggleWatchlist={toggleWatchlist}
                  isInWatchlist={isInWatchlist}
                />
              }
            />
            <Route
              path="/movie/:id"
              element={
                <MovieDetails
                  toggleWatchlist={toggleWatchlist}
                  isInWatchlist={isInWatchlist}
                />
              }
            />
            <Route
              path="/trending"
              element={
                <Trending
                  toggleWatchlist={toggleWatchlist}
                  isInWatchlist={isInWatchlist}
                />
              }
            />
            <Route
              path="/categories"
              element={
                <Categories
                  toggleWatchlist={toggleWatchlist}
                  isInWatchlist={isInWatchlist}
                />
              }
            />
            <Route
              path="/watchlist"
              element={
                <Watchlist
                  watchlist={watchlist}
                  toggleWatchlist={toggleWatchlist}
                />
              }
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}