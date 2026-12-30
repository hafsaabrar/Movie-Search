import React from 'react';

export default function SearchBar({ value, onChange, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="search-form">
      <input
        type="text"
        placeholder="Search movie title..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="search-input"
      />
      <button type="submit" className="search-btn">
        Search
      </button>
    </form>
  );
}