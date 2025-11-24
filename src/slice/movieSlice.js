import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  movieList: [],
  searchMovie: "",
  availableLanguages: [],   // all languages from API
  selectedLanguage: "all",  // default selected
};

const movieSlice = createSlice({
  name: 'movie',
  initialState,
  reducers: {
    setMovieList: (state, action) => {
      state.movieList = action.payload;
    },
    setSearchMovie: (state, action) => {
      state.searchMovie = action.payload;
    },
    setAvailableLanguages: (state, action) => {
      state.availableLanguages = action.payload;
    },
    setSelectedLanguage: (state, action) => {
      state.selectedLanguage = action.payload;
    },
  },
});

export const {
  setMovieList,
  setSearchMovie,
  setAvailableLanguages,
  setSelectedLanguage,
} = movieSlice.actions;

export default movieSlice.reducer;
