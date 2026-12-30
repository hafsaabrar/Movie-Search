import React, { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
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

export default function HomePage({ toggleWatchlist, isInWatchlist }) {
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

  const handleCategorySelect = (cat) => {
    setSearchTerm(cat);
    fetchMovies(cat);
  };

  return (
    <div className="home-container">
      <div className="page-header">
        <h2 className="section-heading">Animated & Family Movies</h2>
        <p className="section-sub">
          Explore titles, view full details, and save favorites to your watchlist.
        </p>
      </div>

      <SearchBar
        value={searchTerm}
        onChange={setSearchTerm}
        onSubmit={handleSearch}
      />

      <CategoryChips
        categories={CATEGORIES}
        selected={searchTerm}
        onSelect={handleCategorySelect}
      />

      {loading && <p className="status-text">Loading movies...</p>}
      {error && !loading && <p className="error-text">{error}</p>}

      {!loading && (
        <div className="movies-grid">
          {movies.map((movie) => (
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