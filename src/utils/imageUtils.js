import { IMAGE_BASE_URL, DEFAULT_POSTER } from '../redux/constants/movieConstants';

export const getMoviePosterUrl = (posterPath) => {
  if (!posterPath || posterPath === null || posterPath === '') {
    return DEFAULT_POSTER;
  }
  
  if (posterPath.startsWith('http')) {
    return posterPath;
  }
  
  return `${IMAGE_BASE_URL}${posterPath}`;
};

export const handleImageError = (event) => {
  event.target.src = DEFAULT_POSTER;
  event.target.onerror = null;
};