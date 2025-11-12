import './index.css'
import {Link} from 'react-router-dom'
import ReactContext from '../../context/ReactContext'
import Header from '../Header'
import MobileHeader from '../MobileHeader'

const Mytrips = () => (
  <ReactContext.Consumer>
    {value => {
      const {cartBookingDetailsList, onToggleDelete} = value
      const cartListLength = cartBookingDetailsList.length

      return (
        <div className="mobile-mytrip-bg">
          <div className="hide-mytrip-small-page">
            <Header />
          </div>
          <div className="mytrip-bg-container">
            {cartListLength === 0 ? (
              <div className="empty-list-item-display">
                <img
                  src="https://res.cloudinary.com/dxcjihox8/image/upload/v1762611771/Vector_5_x2cgga.png"
                  alt="No trips"
                  className="no-visit-image"
                />
                <h1 className="no-upcoming-trip">No upcoming trips.</h1>
                <p className="mytrip-para-empty">
                  When you book a trip, you will see your trip details here.
                </p>
                <Link to="/book-a-new-trip">
                  <button className="mytrip-book-button" type="button">
                    Book a New Trip
                  </button>
                </Link>
              </div>
            ) : (
              <div>
                <h2 className="mytrip-heading">My Trips</h2>
                <ul className="mytrip-list-element-container">
                  {cartBookingDetailsList.map(each => (
                    <li key={each.id} className="Mytrips-list-element">
                      <h3 className="mytrips-location">{each.endLocation}</h3>
                      <div>
                        <p className="mytrip-date">Date</p>
                        <p className="mytrip-start-end-date">
                          {each.startDate} to {each.endDate}
                        </p>
                      </div>

                      <button
                        type="button"
                        className="mytrip-cancel-button"
                        onClick={() => onToggleDelete(each.id)}
                      >
                        Cancel
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <div className="mytrip-mobile-header">
            <MobileHeader />
          </div>
        </div>
      )
    }}
  </ReactContext.Consumer>
)

export default Mytrips
