import { Link } from 'react-router-dom';

export default function ShowCard({ show }) {
  return (
    <div className="show-card">
      <div className="poster-wrapper">
        <img src={show.image} alt={show.title} className="show-poster" />
      </div>
      
      <div className="show-card-info">
        <h3 className="show-card-title">{show.title}</h3>
        <p className="show-card-rating">★ {show.rating}</p>
        <p className="show-card-date">Released: {show.releaseDate}</p>
        
        <Link to={`/shows/details/${show.id}`} className="details-button">
          View Details
        </Link>
      </div>
    </div>
  );
}