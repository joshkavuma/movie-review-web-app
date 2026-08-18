import { getMovies } from '../data/movies'
import MovieCard from '../components/movie card'

function Movies() {
  const movies = getMovies()

  return (
    <div className="movie-grid">
      <div className="movie-cards">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  )
}

export default Movies
