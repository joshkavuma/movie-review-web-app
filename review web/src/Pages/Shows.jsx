import { getShows } from '../data/series'
import ShowCard from '../components/showcard'

function Shows() {
  const shows = getShows()

  return (
    <div className="show-grid">
      <div className="show-cards">
        {shows.map((show) => (
          <ShowCard key={show.id} show={show} />
        ))}
      </div>
    </div>
  )
}

export default Shows
