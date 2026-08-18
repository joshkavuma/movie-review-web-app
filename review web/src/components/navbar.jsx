import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <span>HisReviews</span>
      </div>

      <input className="search-bar" type="text" placeholder="Search any Movie or Tv show" />

      <div className="nav-links">
        <Link className="nav-item" to="/">
         Movies
        </Link>
        <Link className="nav-item" to="/shows">
          Tv Shows
        </Link>
      </div>

      <div className='Auth-buttons'>
        <button className='login-button'>Login</button>
        <button className='signup-button'>Sign Up</button>
      </div>
    </nav>
  )
}

export default Navbar