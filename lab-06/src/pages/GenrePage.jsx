import { Link, useParams } from "react-router";
import GenresNav from "../components/GenresNav.jsx";
import RandomMovieButton from "../components/RandomMovieButton.jsx";
import MovieList from "../components/MovieList.jsx";

function GenrePage({ movies }) {
  const { name } = useParams();
  const genreMovies = movies.filter(movie => movie.genre === name);
  const count = genreMovies.length;

  if (count === 0) {
    return (
      <section className="page__intro">
        <h1>הז'אנר לא נמצא</h1>
        <p>אין בקטלוג סרטים בז'אנר {name}.</p>
        <Link className="back-link" to="/genres">
          → לכל הז'אנרים
        </Link>
      </section>
    );
  }

  return (
    <>
      <GenresNav movies={movies} />
      <section className="page__intro">
        <h1>{name}</h1>
        <p>{count === 1 ? "סרט אחד" : `${count} סרטים`} בז'אנר הזה</p>
        <Link className="back-link" to="/genres">
          → לכל הז'אנרים
        </Link>
      </section>

      <MovieList title={`הסרטים בז'אנר ${name}`} movies={genreMovies} />
      <div className="toolbar">
        <RandomMovieButton movies={genreMovies} />
      </div>
    </>
  );
}

export default GenrePage;
