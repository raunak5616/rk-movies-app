export const getMovieByName = (movies, value) => {
  const filteredMovie =
    movies?.length > 0
      ? movies.filter(movie => movie?.title?.toLowerCase().includes(value.toLowerCase()))
      : movies;

  return filteredMovie;
};
