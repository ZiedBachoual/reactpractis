import { legacy_createStore as createStore, combineReducers, applyMiddleware, compose } from 'redux';
import {thunk} from 'redux-thunk';
import movieReducer from './reducers/movieReducer';

// Combiner les reducers
const rootReducer = combineReducers({
  movies: movieReducer,
});

// Configuration pour Redux DevTools
const composeEnhancers = 
  (typeof window !== 'undefined' && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__) || compose;

// Créer le store avec middleware
export const store = createStore(
  rootReducer,
  composeEnhancers(applyMiddleware(thunk))
);