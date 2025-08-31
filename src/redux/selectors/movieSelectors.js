export const selectMovies = (state) => state.movies.movies;

export const selectLoading = (state) => state.movies.loading;

export const selectError = (state) => state.movies.error;

export const selectSearchQuery = (state) => state.movies.searchQuery;

export const selectFavorites = (state) => state.movies.favorites;

export const selectFavoriteById = (state, movieId) => 
  state.movies.favorites.find(movie => movie.id === movieId);

export const selectIsFavorite = (state, movieId) => 
  state.movies.favorites.some(movie => movie.id === movieId);

export const selectMovieCount = (state) => state.movies.movies.length;

export const selectFavoriteCount = (state) => state.movies.favorites.length;