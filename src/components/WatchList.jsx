import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

export default function Watchlist({ watchlist, toggleWatchlist }) {
  return (
    <div className="home-container">
      <h2 className="section-heading">My Watchlist</h2>

      {watchlist.length === 0 ? (
        <p className="status-text">Your watchlist is empty.</p>
      ) : (
        <div className="movies-grid">
          {watchlist.map((movie) => (
            <div key={movie.imdbID} className="movie-card">
              <Link to={`/movie/${movie.imdbID}`} className="movie-card-link">
                <img
                  src={movie.Poster}
                  alt={movie.Title}
                  className="movie-poster"
                />
                <div className="movie-info">
                  <h4 className="movie-title">{movie.Title}</h4>
                  <small className="movie-year">{movie.Year}</small>
                </div>
              </Link>

              <button
                type="button"
                className="watchlist-btn saved"
                onClick={() => toggleWatchlist(movie)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}