import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const CATEGORIES = [
  'Kung Fu Panda',
  'The Lion King',
  'Madagascar',
  'Zootopia',
  'Ice Age',
  'Finding Nemo',
  'Garfield',
  'Paddington',
];

export default function Home({ toggleWatchlist, isInWatchlist }) {
  const [searchTerm, setSearchTerm] = useState('Kung Fu Panda');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchMovies = async (query) => {
    const cleanQuery = (query || '').trim();
    if (!cleanQuery) return;

    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?s=${encodeURIComponent(cleanQuery)}&type=movie&apikey=trilogy`
      );
      const data = await response.json();

      if (data.Response === 'True' && Array.isArray(data.Search)) {
        const validMovies = data.Search.filter(
          (movie) => movie.Poster && movie.Poster !== 'N/A'
        );
        setMovies(validMovies);
        if (validMovies.length === 0) {
          setError('No posters found for this search.');
        }
      } else {
        setError('No movies found. Try another title.');
        setMovies([]);
      }
    } catch {
      setError('Could not load movies. Please try again.');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies('Kung Fu Panda');
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchMovies(searchTerm);
  };

  return (
    <div className="home-container">
      <h2 className="section-heading">Animated & Family Movies</h2>

      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search movie title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <button type="submit" className="search-btn">
          Search
        </button>
      </form>

      <div className="category-container">
        {CATEGORIES.map((cat) => (
          <button
            type="button"
            key={cat}
            onClick={() => {
              setSearchTerm(cat);
              fetchMovies(cat);
            }}
            className={`category-btn ${searchTerm === cat ? 'active' : ''}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading && <p className="status-text">Loading movies...</p>}
      {error && !loading && <p className="error-text">{error}</p>}

      {!loading && (
        <div className="movies-grid">
          {movies.map((movie) => {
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