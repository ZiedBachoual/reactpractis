import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import SearchBar from "./components/SearchBar/SearchBar";
import MovieList from "./components/MovieList/MovieList";
import Favorites from "./components/Favorites/Favorites";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState('movies');

  return (
    <div className="App">
      <header className="app-header">
        <h1>🎬 Movie Database</h1>
        <p>Discover and save your favorite movies</p>
      </header>

      <nav className="app-nav">
        <button 
          className={`nav-btn ${activeTab === 'movies' ? 'active' : ''}`}
          onClick={() => setActiveTab('movies')}
        >
          Movies
        </button>
        <button 
          className={`nav-btn ${activeTab === 'favorites' ? 'active' : ''}`}
          onClick={() => setActiveTab('favorites')}
        >
          Favorites
        </button>
        <button 
          className="nav-btn"
          onClick={() => window.open('/redux-sequence-diagram.html', '_blank')}
        >
          Redux Sequence Diagram
        </button>
        <button 
          className="nav-btn"
          onClick={() => window.open('/redux-slides.html', '_blank')}
        >
          Redux Slides
        </button>
        <button 
          className="nav-btn"
          onClick={() => window.open('/redux-visual-sequence.html', '_blank')}
        >
          Redux Visual Sequence
        </button>
      </nav>

      {activeTab === 'movies' && (
        <>
          <SearchBar />
          <MovieList />
        </>
      )}

      {activeTab === 'favorites' && <Favorites />}
    </div>
  );
}

export default App;