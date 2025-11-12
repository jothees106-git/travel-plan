import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const MobileHeader = props => {
  const {history, location} = props

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  const currentPath = location.pathname

  return (
    <div className="mb-header-container">
      <ul className="mb-nav-items">
        <li>
          <Link
            to="/"
            className={`mb-nav-link-item ${
              currentPath === '/' ? 'active-tab' : ''
            }`}
          >
            <img
              src="https://res.cloudinary.com/dxcjihox8/image/upload/v1762626415/mobile-home_xl741l.jpg"
              className="logo"
              alt="Home"
            />
          </Link>
        </li>
        <li>
          <Link
            to="/my-trips"
            className={`mb-nav-link-item ${
              currentPath === '/my-trips' ? 'active-tab' : ''
            }`}
          >
            <img
              src="https://res.cloudinary.com/dxcjihox8/image/upload/v1762612101/Vector_3_bngfis.png"
              alt="My Trips"
            />
          </Link>
        </li>
        <li>
          <button
            className="mb-img-logout-button mb-nav-link-item"
            type="button"
            onClick={onClickLogout}
          >
            <img
              src="https://res.cloudinary.com/dxcjihox8/image/upload/v1762626766/rmobile-backicon_pde23c.png"
              alt="Logout"
            />
          </button>
        </li>
      </ul>
    </div>
  )
}

export default withRouter(MobileHeader)
