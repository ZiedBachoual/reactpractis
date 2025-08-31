import { MOVIE_ACTION_TYPES, INITIAL_STATE } from '../constants/movieConstants';

const movieReducer = (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case MOVIE_ACTION_TYPES.FETCH_MOVIES_REQUEST:
      return {
        ...state,
        loading: true,
        error: null
      };

    case MOVIE_ACTION_TYPES.FETCH_MOVIES_SUCCESS:
      return {
        ...state,
        loading: false,
        movies: action.payload,
        error: null
      };

    case MOVIE_ACTION_TYPES.FETCH_MOVIES_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload
      };

    case MOVIE_ACTION_TYPES.SET_SEARCH_QUERY:
      return {
        ...state,
        searchQuery: action.payload
      };

    case MOVIE_ACTION_TYPES.ADD_TO_FAVORITES:
      const movieToAdd = action.payload;
      const exists = state.favorites.find(fav => fav.id === movieToAdd.id);
      
      if (exists) {
        return state; // Ne rien faire si le film existe déjà
      }
      
      return {
        ...state,
        favorites: [...state.favorites, movieToAdd]
      };

    case MOVIE_ACTION_TYPES.REMOVE_FROM_FAVORITES:
      return {
        ...state,
        favorites: state.favorites.filter(movie => movie.id !== action.payload)
      };

    case MOVIE_ACTION_TYPES.CLEAR_ERROR:
      return {
        ...state,
        error: null
      };

    default:
      return state;
  }
};

export default movieReducer;