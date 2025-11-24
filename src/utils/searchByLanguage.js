export const searchByLanguage = (movies, value) => {
    if(movies?.length > 0)
       { 
        return movies.filter((movie) =>movie?.original_language=== value)
      }
      

  return movies;
};
