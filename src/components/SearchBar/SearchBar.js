import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMovies, setSearchQuery } from '../../redux/actions/movieActions';
import { selectSearchQuery } from '../../redux/selectors/movieSelectors';
import './SearchBar.css';

const SearchBar = () => {
  const dispatch = useDispatch();
  const searchQuery = useSelector(selectSearchQuery);
  const [inputValue, setInputValue] = useState(searchQuery);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      dispatch(setSearchQuery(inputValue));
      dispatch(fetchMovies(inputValue));
    }
  };

  const handleClear = () => {
    setInputValue('');
    dispatch(setSearchQuery(''));
    dispatch(fetchMovies());
  };

  return (
    <div className="search-bar">
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Search for movies..."
          className="search-input"
        />
        <button type="submit" className="search-btn">Search</button>
        {inputValue && (
          <button type="button" onClick={handleClear} className="clear-btn">Clear</button>
        )}
      </form>
    </div>
  );
};

export default SearchBar;