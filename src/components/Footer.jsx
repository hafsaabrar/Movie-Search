import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="app-footer">
      <div className="footer-left">
        <span>Movie catalog powered by OMDb API</span>
        <span className="footer-dot">•</span>
        <span>Local watchlist storage active</span>
      </div>

      <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/trending">Trending</Link>
        <Link to="/categories">Categories</Link>
        <Link to="/watchlist">Watchlist</Link>
      </div>
    </footer>
  );
}