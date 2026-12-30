import React from 'react';

export default function CategoryChips({ categories, selected, onSelect }) {
  return (
    <div className="category-container">
      {categories.map((cat) => (
        <button
          type="button"
          key={cat}
          onClick={() => onSelect(cat)}
          className={`category-btn ${selected === cat ? 'active' : ''}`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}