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
      <img src={movie.image} alt={movie.title} />
      <h1>{movie.title}</h1>
      <h2>{movie.description}</h2>
    </div>
  )
}

export default Details
