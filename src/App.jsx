import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import TrendingPage from './pages/TrendingPage';
import CategoriesPage from './pages/CategoriesPage';
import WatchlistPage from './pages/WatchlistPage';
import MovieDetailsPage from './pages/MovieDetailsPage';
import './App.css';

export default function App() {
  const [watchlist, setWatchlist] = useState(() => {
    const saved = localStorage.getItem('movie_app_watchlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('movie_app_theme') === 'dark';
  });

  useEffect(() => {
    localStorage.setItem('movie_app_watchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  useEffect(() => {
    localStorage.setItem('movie_app_theme', darkMode ? 'dark' : 'light');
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
        <div className="app-container">
          <Navbar
            watchlistCount={watchlist.length}
            darkMode={darkMode}
            onToggleTheme={() => setDarkMode((prev) => !prev)}
          />

          <main className="page-main">
            <Routes>
              <Route
                path="/"
                element={
                  <HomePage
                    toggleWatchlist={toggleWatchlist}
                    isInWatchlist={isInWatchlist}
                  />
                }
              />
              <Route
                path="/trending"
                element={
                  <TrendingPage
                    toggleWatchlist={toggleWatchlist}
                    isInWatchlist={isInWatchlist}
                  />
                }
              />
              <Route
                path="/categories"
                element={
                  <CategoriesPage
                    toggleWatchlist={toggleWatchlist}
                    isInWatchlist={isInWatchlist}
                  />
                }
              />
              <Route
                path="/watchlist"
                element={
                  <WatchlistPage
                    watchlist={watchlist}
                    toggleWatchlist={toggleWatchlist}
                  />
                }
              />
              <Route
                path="/movie/:id"
                element={
                  <MovieDetailsPage
                    toggleWatchlist={toggleWatchlist}
                    isInWatchlist={isInWatchlist}
                  />
                }
              />
            </Routes>
          </main>

          <Footer />
        </div>
      </div>
    </Router>
  );
}