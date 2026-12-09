import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

export default function Trending({ toggleWatchlist, isInWatchlist }) {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const response = await fetch(
          'https://www.omdbapi.com/?s=2024&type=movie&apikey=trilogy'
        );
        const data = await response.json();
        if (data.Response === 'True' && Array.isArray(data.Search)) {
          const valid = data.Search.filter(
            (m) => m.Poster && m.Poster !== 'N/A'
          );
          setTrendingMovies(valid);
        }
      } catch {
        setTrendingMovies([]);
      } finally {
        setLoading(false);
      }
    };
    fetchTrending();
  }, []);

  return (
    <div className="home-container">
      <h2 className="section-heading">Trending Movies</h2>

      {loading ? (
        <p className="status-text">Loading trending movies...</p>
      ) : (
        <div className="movies-grid">
          {trendingMovies.map((movie) => {
            const saved = isInWatchlist(movie.imdbID);
            return (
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
                  className={`watchlist-btn ${saved ? 'saved' : ''}`}
                  onClick={() => toggleWatchlist(movie)}
                >
                  {saved ? '✓ Saved' : '+ Watchlist'}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}