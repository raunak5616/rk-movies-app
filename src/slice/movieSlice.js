import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  movieList: [],
  searchMovie: '',
};

const movieSlice = createSlice({
  name: 'movie',
  initialState,
  reducers: {
    setMovieList: (state, action) => {
      state.movieList = action.payload;
    },
    setSearchMovie:(state,action)=>{
        state.searchMovie=action.payload;
        }
  },
});

export const { setMovieList,setSearchMovie } = movieSlice.actions; // action
export default movieSlice.reducer; // reducer
