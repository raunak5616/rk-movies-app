export const getMovieByName = (movies, value) => {
  if (!movies || movies.length === 0) return movies;

  // If search box is empty → return full list
  if (!value || value.trim() === "") return movies;

  const search = value ? value.toLowerCase():"";

  return movies.filter(movie =>
    movie?.title?.toLowerCase().includes(search)
  );
};
