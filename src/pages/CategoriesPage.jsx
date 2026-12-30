import React, { useState, useEffect } from 'react';
import CategoryChips from '../components/CategoryChips';
import MovieCard from '../components/MovieCard';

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

export default function CategoriesPage({ toggleWatchlist, isInWatchlist }) {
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
      <div className="page-header">
        <h2 className="section-heading">Categories</h2>
        <p className="section-sub">Browse movies by popular family franchises.</p>
      </div>

      <CategoryChips
        categories={CATEGORIES}
        selected={selectedCategory}
        onSelect={loadCategory}
      />

      {loading ? (
        <p className="status-text">Loading {selectedCategory}...</p>
      ) : (
        <div className="movies-grid">
          {categoryMovies.map((movie) => (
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