import {Link, Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'
import Header from '../Header'
import MobileHeader from '../MobileHeader'

const Home = () => {
  const token = Cookies.get('jwt_token')
  if (token === undefined) {
    return <Redirect to="/login" />
  }
  return (
    <div className="Home-container">
      <div>
        <div className="hide-small-page-header">
          <Header />
        </div>
        <div className="image-content">
          <div>
            <h1 className="tavel-relax-memories">Travel. Relax. Memories.</h1>
            <p className="home-paragraph">
              With travel trip you can experience new travel and the best
              tourist destinations.
            </p>
            <Link to="/book-a-new-trip">
              <button className="book-a-new-trip" type="button">
                Book a New Trip
              </button>
            </Link>
          </div>

          <img
            src="https://i.postimg.cc/c42BgdQB/image-5-5.png"
            className="home-image"
            alt="home-image"
          />
        </div>
      </div>
      <div className="mobile-header">
        <MobileHeader />
      </div>
    </div>
  )
}

export default Home
