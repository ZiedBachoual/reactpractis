export const MOVIE_ACTION_TYPES = {
  FETCH_MOVIES_REQUEST: 'FETCH_MOVIES_REQUEST',
  FETCH_MOVIES_SUCCESS: 'FETCH_MOVIES_SUCCESS',
  FETCH_MOVIES_FAILURE: 'FETCH_MOVIES_FAILURE',
  SET_SEARCH_QUERY: 'SET_SEARCH_QUERY',
  ADD_TO_FAVORITES: 'ADD_TO_FAVORITES',
  REMOVE_FROM_FAVORITES: 'REMOVE_FROM_FAVORITES',
  CLEAR_ERROR: 'CLEAR_ERROR'
};

export const INITIAL_STATE = {
  movies: [],
  loading: false,
  error: null,
  searchQuery: '',
  favorites: [],
};

export const API_ENDPOINTS = {
  SEARCH_MOVIES: (query) => `https://api.themoviedb.org/3/search/movie?api_key=e6458dddfec5695e0b8873a3a4f0370e&query=${query}`,
  POPULAR_MOVIES: 'https://api.themoviedb.org/3/movie/popular?api_key=e6458dddfec5695e0b8873a3a4f0370e'
};

export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

export const DEFAULT_POSTER = 'https://via.placeholder.com/500x750/34495e/ecf0f1?text=🎬+MOVIE+🎬&font=arial';

export const MOCK_MOVIES = [
  {
    id: 1,
    title: 'The Shawshank Redemption',
    overview: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
    poster_path: 'https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg',
    release_date: '1994-09-23',
    vote_average: 9.3
  },
  {
    id: 2,
    title: 'The Godfather',
    overview: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
    poster_path: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
    release_date: '1972-03-14',
    vote_average: 9.2
  },
  {
    id: 3,
    title: 'The Dark Knight',
    overview: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
    poster_path: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    release_date: '2008-07-18',
    vote_average: 9.0
  },
  {
    id: 4,
    title: 'Pulp Fiction',
    overview: 'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
    poster_path: 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg',
    release_date: '1994-10-14',
    vote_average: 8.9
  },
  {
    id: 5,
    title: 'Inception',
    overview: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
    poster_path: 'https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg',
    release_date: '2010-07-16',
    vote_average: 8.8
  }
];