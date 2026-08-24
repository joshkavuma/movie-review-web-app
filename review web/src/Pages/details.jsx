import { getMovieById } from '../data/movies'
import { useParams } from 'react-router-dom'

function Details() {
  const { id } = useParams()
  const movie = getMovieById(id)

  if (!movie) {
    return <p>Movie not found.</p>
  }

  return (
    <div className="details">
      <img className="details-image" src={movie.image} alt={movie.title} />
      <div className="details-content">
        <h1 className="movie-title">{movie.title}</h1>
        <h2 className="movie-description">{movie.description}</h2>
      </div>
    </div>
  )
}

export default Details
