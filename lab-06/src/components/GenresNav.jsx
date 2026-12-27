import { NavLink } from "react-router";
import { getGenres } from "../getGenres.js";

function GenresNav({ movies }) {
  const genres = getGenres(movies);

  return (
    <nav className="genres-nav" aria-label="ניווט בין ז'אנרים">
      {genres.map(genre => (
        <NavLink className="btn" key={genre} to={`/genres/${genre}`}>
          {genre}
        </NavLink>
      ))}
    </nav>
  );
}

export default GenresNav;
