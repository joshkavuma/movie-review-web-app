import { Link } from 'react-router-dom';

export default function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <div className="poster-wrapper">
        <img src={movie.image} alt={movie.title} className="movie-poster" />
      </div>
      
      <div className="movie-card-info">
        <h3 className="movie-card-title">{movie.title}</h3>
        <p className="movie-card-rating">★ {movie.rating}</p>
        <p className="movie-card-date">Released: {movie.releaseDate}</p>
        
        <Link  to={`/details/${movie.id}`} className="details-button">
          View Details
        </Link>
      </div>
    </div>
  );
}