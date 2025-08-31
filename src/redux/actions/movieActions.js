import { MOVIE_ACTION_TYPES, API_ENDPOINTS, MOCK_MOVIES } from '../constants/movieConstants';
import { getMoviePosterUrl } from '../../utils/imageUtils';

// Créateurs d'actions synchrones
export const fetchMoviesRequest = () => ({
  type: MOVIE_ACTION_TYPES.FETCH_MOVIES_REQUEST
});

export const fetchMoviesSuccess = (movies) => ({
  type: MOVIE_ACTION_TYPES.FETCH_MOVIES_SUCCESS,
  payload: movies
});

export const fetchMoviesFailure = (error) => ({
  type: MOVIE_ACTION_TYPES.FETCH_MOVIES_FAILURE,
  payload: error
});

export const setSearchQuery = (query) => ({
  type: MOVIE_ACTION_TYPES.SET_SEARCH_QUERY,
  payload: query
});

export const addToFavorites = (movie) => ({
  type: MOVIE_ACTION_TYPES.ADD_TO_FAVORITES,
  payload: movie
});

export const removeFromFavorites = (movieId) => ({
  type: MOVIE_ACTION_TYPES.REMOVE_FROM_FAVORITES,
  payload: movieId
});

export const clearError = () => ({
  type: MOVIE_ACTION_TYPES.CLEAR_ERROR
});

// Fonction utilitaire pour formater les données
const formatMovieData = (movie) => ({
  ...movie,
  poster_path: getMoviePosterUrl(movie.poster_path),
  vote_average: movie.vote_average || 0,
  overview: movie.overview || 'No overview available',
  release_date: movie.release_date || 'Unknown'
});

// Action asynchrone avec redux-thunk (plus simple à comprendre)
export const fetchMovies = (searchQuery = 'popular') => {
  return async (dispatch) => {
    // 1. Démarrer le chargement
    dispatch(fetchMoviesRequest());
    
    try {
      // 2. Choisir l'endpoint
      const endpoint = searchQuery === 'popular' 
        ? API_ENDPOINTS.POPULAR_MOVIES
        : API_ENDPOINTS.SEARCH_MOVIES(searchQuery);
        
      // 3. Faire l'appel API
      const response = await fetch(endpoint);
      
      if (!response.ok) {
        throw new Error('Erreur réseau');
      }
      
      const data = await response.json();
      const formattedMovies = data.results.map(formatMovieData);
      
      // 4. Succès - dispatcher les données
      dispatch(fetchMoviesSuccess(formattedMovies));
      
    } catch (error) {
      console.error('API Error:', error);
      
      // 5. Erreur - utiliser les données mock
      dispatch(fetchMoviesSuccess(MOCK_MOVIES));
    }
  };
};