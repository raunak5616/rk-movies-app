import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  movieList: [],
};

const movieSlice = createSlice({
  name: 'movie',
  initialState,
  reducers: {
    setMovieList: (state, action) => {
      state.movieList = action.payload;
    },
  },
});

export const { setMovieList } = movieSlice.actions; // action
export default movieSlice.reducer; // reducer
