import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const Header = props => {
  const {history, location} = props
  const onClickLogout = () => {
    const {history} = props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  console.log(location.pathname)

  return (
    <div className="header-container">
      <Link to="/" className="nav-link">
        <h1 className="travel-trip-header">Travel Trip</h1>
      </Link>
      <ul className="nav-items">
        <li>
          <Link
            to="/"
            className={`nav-link ${
              location.pathname === '/' ? 'active-Header' : 'nav-name'
            }`}
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/my-trips"
            className={`nav-link ${
              location.pathname === '/my-trips' ? 'active-Header' : 'nav-name'
            }`}
          >
            My Trips
          </Link>
        </li>
      </ul>
      <button
        className="logout-button"
        onClick={onClickLogout}
        data-testid="logout-button"
      >
        Logout
      </button>
    </div>
  )
}

export default withRouter(Header)
