import React from 'react';
import { useSelector } from 'react-redux';
import { selectFavorites } from '../../redux/selectors/movieSelectors';
import MovieCard from '../MovieCard/MovieCard';
import './Favorites.css';

const Favorites = () => {
  const favorites = useSelector(selectFavorites);

  if (favorites.length === 0) {
    return (
      <div className="favorites">
        <h2>My Favorites</h2>
        <div className="no-favorites">
          <p>You haven't added any movies to your favorites yet.</p>
          <p>Search for movies and add them to your favorites!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="favorites">
      <h2>My Favorites ({favorites.length})</h2>
      <div className="favorites-grid">
        {favorites.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default Favorites;