import { getMovieById } from '../data/movies'
import { getShowById } from '../data/series'
import { useParams } from 'react-router-dom'

function Details({ type = 'movie' }) {
  const { id } = useParams()
  const item = type === 'show' ? getShowById(id) : getMovieById(id)

  if (!item) {
    return <p>{type === 'show' ? 'Show' : 'Movie'} not found.</p>
  }

  return (
    <div className="details">
      <img className="details-image" src={item.image} alt={item.title} />
      <div className="details-content">
        <h1 className="movie-title">{item.title}</h1>
        <h2 className="movie-description">{item.description}</h2>
      </div>
    </div>
  )
}

export default Details
