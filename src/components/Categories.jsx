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

export default function Categories({ toggleWatchlist, isInWatchlist }) {
  const [selectedCategory, setSelectedCategory] = useState('Kung Fu Panda');
  const [categoryMovies, setCategoryMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadCategory = async (movieName) => {
    setSelectedCategory(movieName);
    setLoading(true);
    try {
      const response = await fetch(
        `https://www.omdbapi.com/?s=${encodeURIComponent(movieName)}&type=movie&apikey=trilogy`
      );
      const data = await response.json();
      if (data.Response === 'True' && Array.isArray(data.Search)) {
        const validMovies = data.Search.filter(
          (movie) => movie.Poster && movie.Poster !== 'N/A'
        );
        setCategoryMovies(validMovies);
      } else {
        setCategoryMovies([]);
      }
    } catch {
      setCategoryMovies([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategory('Kung Fu Panda');
  }, []);

  return (
    <div className="home-container">
      <h2 className="section-heading">Categories</h2>

      <div className="category-container">
        {CATEGORIES.map((cat) => (
          <button
            type="button"
            key={cat}
            onClick={() => loadCategory(cat)}
            className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="status-text">Loading {selectedCategory}...</p>
      ) : (
        <div className="movies-grid">
          {categoryMovies.map((movie) => {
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