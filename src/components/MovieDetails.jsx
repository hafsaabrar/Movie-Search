import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './MovieDetails.css';

export default function MovieDetails({ toggleWatchlist, isInWatchlist }) {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getMovieDetails = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `https://www.omdbapi.com/?i=${encodeURIComponent(id)}&plot=full&apikey=trilogy`
        );
        const data = await response.json();
        setMovie(data.Response === 'True' ? data : null);
      } catch {
        setMovie(null);
      } finally {
        setLoading(false);
      }
    };
    getMovieDetails();
  }, [id]);

  if (loading) {
    return <p className="status-text">Loading details...</p>;
  }

  if (!movie) {
    return (
      <div className="details-container">
        <Link to="/" className="back-link">
          ← Back to Home
        </Link>
        <p className="status-text">Movie details not found.</p>
      </div>
    );
  }

  const saved = isInWatchlist(movie.imdbID);

  return (
    <div className="details-container">
      <Link to="/" className="back-link">
        ← Back to Home
      </Link>

      <div className="details-card">
        <img
          src={
            movie.Poster && movie.Poster !== 'N/A'
              ? movie.Poster
              : 'https://via.placeholder.com/300x450?text=No+Poster'
          }
          alt={movie.Title}
          className="details-poster"
        />

        <div className="details-body">
          <h1 className="details-title">{movie.Title}</h1>
          <p className="details-rating">⭐ {movie.imdbRating} / 10</p>

          <p className="details-meta">
            <strong>Genre:</strong> {movie.Genre}
          </p>
          <p className="details-meta">
            <strong>Released:</strong> {movie.Released}
          </p>
          <p className="details-meta">
            <strong>Actors:</strong> {movie.Actors}
          </p>
          <p className="details-plot">{movie.Plot}</p>

          <button
            type="button"
            className={`detail-watchlist-btn ${saved ? 'saved' : ''}`}
            onClick={() => toggleWatchlist(movie)}
          >
            {saved ? '✓ In Watchlist' : '+ Add to Watchlist'}
          </button>
        </div>
      </div>
    </div>
  );
}