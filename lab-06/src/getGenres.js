export function getGenres(movies) {
  const firstMovies = movies.filter(movie =>
    movies.find(other => other.genre === movie.genre) === movie
  );
  return firstMovies.map(movie => movie.genre);
}
