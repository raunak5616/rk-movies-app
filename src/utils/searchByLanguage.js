export const searchByLanguage = (movies, value) => {
  const filteredMovie =
    movies?.length > 0
      ? movies.filter((movie) =>
          movie?.original_language?.toLowerCase() === value
        )
      : movies;

  return filteredMovie;
};
