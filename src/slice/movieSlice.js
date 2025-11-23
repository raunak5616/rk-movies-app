import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  movieList: [],
  searchMovie: '',
  language:'',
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
        },
    setLanguage:(state,action)=>{
      state.language=action.payload;
    }
  },
});

export const { setMovieList,setSearchMovie,setLanguage } = movieSlice.actions; // action
export default movieSlice.reducer; // reducer
