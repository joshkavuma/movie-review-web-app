import { Link } from 'react-router-dom'

function Navbar({setIsSignUp}) {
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
        <Link onClick={() => setIsSignUp(false)} to="/Auth" className='login-button'>Login</Link>
        <Link onClick={() => setIsSignUp(true)} to="/Auth" className='signup-button'>SignUp</Link>
      </div>
    </nav>
  )
}

export default Navbar