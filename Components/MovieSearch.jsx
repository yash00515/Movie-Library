 import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { searchMovies } from "../redux/MovieSlice"; //  
import MovieDetails from "./MovieDetails";

const MovieSearch = () => {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const { movies, loading, error } = useSelector((state) => state.movies);

  useEffect(() => {
    if (query.length > 2) {
      dispatch(searchMovies(query));
    }
  }, [query, dispatch]);

  return (
    <div className="container mt-4">
      <h2 className="text-light mb-4">Search Movies</h2>
      <input
        type="text"
        className="form-control mb-3"
        placeholder="Type to search..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {loading && <p className="text-light">Loading...</p>}
      {error && <p className="text-danger">{error}</p>}
      <div className="row">
        {movies.map((movie) => (
          <MovieDetails key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default MovieSearch;
