import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getMovies } from '../../api';
import Navbar from '../../components/Navbar';
import MovieCard from '../../moviecard'

const MovieList = () => {
  const dispatch = useDispatch();
  

  useEffect(() => {
    dispatch(getMovies());
  }, [dispatch]);

  return (
    <div>
        <Navbar />
      <h2>Popular Movies</h2>
      <MovieCard />
    </div>

  );
};

export default MovieList;
