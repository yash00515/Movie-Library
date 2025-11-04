 import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPopularMovies } from "../redux/MovieSlice";
import MovieDetails from "./MovieDetails";
import Loader from "./Loader";

const MovieList = () => {
  const dispatch = useDispatch();
  const { movies, loading } = useSelector((s) => s.movie);

  useEffect(() => {
  dispatch(fetchPopularMovies());
}, [dispatch]);


  if (loading) return <Loader />;

  return (
    <div className="container mt-4">
      <div className="row">
        {movies.map((m) => (
          <div className="col-md-3 mb-4" key={m.id}>
            <MovieDetails movie={m} />
          </div>
        ))}
      </div>
    </div>
  );
};
export default MovieList;
