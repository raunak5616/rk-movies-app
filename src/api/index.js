import axios from 'axios';
import {
  setMovieList,
  setAvailableLanguages
} from '../slice/movieSlice';

const url = "https://api.themoviedb.org/3/movie/popular?api_key=989edc9c657a157eed76b537d0eba030";

// fetch all movies
export const getMovies = () => async dispatch => {
  try {
    const response = await axios.get(url);
    dispatch(setMovieList(response.data.results));
  } catch (err) {
    console.error(err);
  }
};

// fetch all unique languages
export const getAllLanguages = () => async dispatch => {
  try {
    const response = await axios.get(url);
    const languages = response.data.results.map(item => item.original_language);
    const uniqueLanguages = [...new Set(languages)];
    dispatch(setAvailableLanguages(uniqueLanguages));
  } catch (err) {
    console.error(err);
  }
};
