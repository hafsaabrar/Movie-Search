import React from 'react';
import { Link } from 'react-router-dom';

export default function MovieCard({
  movie,
  saved,
  onToggleWatchlist,
  removeLabel = 'Remove',
}) {
  return (
    <div className="movie-card">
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
        className={`watchlist-btn ${saved ? 'saved' : ''}`}
        onClick={() => onToggleWatchlist(movie)}
      >
        {saved ? removeLabel : '+ Watchlist'}
      </button>
    </div>
  );
}