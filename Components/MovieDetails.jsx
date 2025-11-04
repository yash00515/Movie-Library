 import { Link } from "react-router-dom";

const MovieDetails = ({ movie }) => {
  return (
    <div className="card shadow-sm">
      <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} className="card-img-top" />
      <div className="card-body">
        <h6 className="card-title">{movie.title}</h6>
        <Link to={`/movie/${movie.id}`} className="btn btn-primary btn-sm mt-2">Details</Link>
      </div>
    </div>
  );
};
export default MovieDetails;
