import React from 'react';
import { Link } from 'react-router-dom';
import MovieCard from '../components/MovieCard';

export default function WatchlistPage({ watchlist, toggleWatchlist }) {
  return (
    <div className="home-container">
      <div className="page-header">
        <h2 className="section-heading">My Watchlist</h2>
        <p className="section-sub">Saved movies stored locally in your browser.</p>
      </div>

      {watchlist.length === 0 ? (
        <div className="empty-box">
          <p className="status-text">Your watchlist is empty.</p>
          <Link to="/" className="search-btn inline-btn">
            Browse Movies
          </Link>
        </div>
      ) : (
        <div className="movies-grid">
          {watchlist.map((movie) => (
            <MovieCard
              key={movie.imdbID}
              movie={movie}
              saved
              onToggleWatchlist={toggleWatchlist}
              removeLabel="Remove"
            />
          ))}
        </div>
      )}
    </div>
  );
}