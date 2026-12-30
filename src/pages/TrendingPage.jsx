import React, { useState, useEffect } from 'react';
import MovieCard from '../components/MovieCard';

export default function TrendingPage({ toggleWatchlist, isInWatchlist }) {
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
      <div className="page-header">
        <h2 className="section-heading">Trending Movies</h2>
        <p className="section-sub">Recent popular releases available to explore.</p>
      </div>

      {loading ? (
        <p className="status-text">Loading trending movies...</p>
      ) : (
        <div className="movies-grid">
          {trendingMovies.map((movie) => (
            <MovieCard
              key={movie.imdbID}
              movie={movie}
              saved={isInWatchlist(movie.imdbID)}
              onToggleWatchlist={toggleWatchlist}
              removeLabel="Saved"
            />
          ))}
        </div>
      )}
    </div>
  );
}