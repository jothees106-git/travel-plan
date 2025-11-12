import {Component} from 'react'
import ReactContext from '../../context/ReactContext'
import {AiOutlineInfoCircle} from 'react-icons/ai'
import Header from '../Header'
import {v4} from 'uuid'
import './index.css'
import MobileHeader from '../MobileHeader'

const stepsList = [
  {stepId: 'YOUR_DETAILS', displayText: 'Your Details'},
  {stepId: 'DATE_SELECTION', displayText: 'Date Selection'},
  {stepId: 'GUESTS', displayText: 'Guests'},
  {stepId: 'TRAVEL_ASSISTANCE', displayText: 'Travel Assistance'},
  {stepId: 'CONFIRMATION', displayText: 'Confirmation'},
]

const travelAssistanceList = [
  {value: 'car', displayText: 'Car'},
  {value: 'flight', displayText: 'Flight'},
  {value: 'bus', displayText: 'Bus'},
  {value: 'train', displayText: 'Train'},
]

class Copy extends Component {
  state = {
    activeTripDetailsId: stepsList[0].stepId,
    nameError: '',
    startLocationError: '',
    endLocationError: '',
    startDateError: '',
    endDateError: '',
    checkBoxStatus: false,
  }

  renderYourDetails = value => {
    const {
      name,
      onToggleName,
      onToggleStartLoaction,
      startLocation,
      onToggleEndLocation,
      endLocation,
    } = value

    const {nameError, startLocationError, endLocationError} = this.state

    const onChangeYourDetailsName = event => {
      onToggleName(event.target.value)
      if (event.target.value.trim() !== '') {
        this.setState({nameError: ''})
      }
    }

    const onChangeStartLocation = event => {
      onToggleStartLoaction(event.target.value)
      if (event.target.value.trim() !== '') {
        this.setState({startLocationError: ''})
      }
    }

    const onChangeEndLocation = event => {
      onToggleEndLocation(event.target.value)
      if (event.target.value.trim() !== '') {
        this.setState({endLocationError: ''})
      }
    }

    const onBlurName = () => {
      const {nameError} = this.state

      if (name.trim() === '') {
        this.setState({nameError: 'Enter your name'})
      }
    }

    const onBlurStartLocation = () => {
      if (startLocation.trim() === '') {
        this.setState({startLocationError: 'Enter your start location'})
      }
    }
    const onBlurEndLocation = () => {
      if (endLocation.trim() === '') {
        this.setState({endLocationError: 'Enter your end location'})
      }
    }

    const onSubmitYourDetails = event => {
      event.preventDefault()
      if (
        name.trim() !== '' &&
        startLocation.trim() !== '' &&
        endLocation.trim() !== ''
      ) {
        this.setState({activeTripDetailsId: stepsList[1].stepId})
      } else {
        onBlurName()
        onBlurEndLocation()
        onBlurStartLocation()
      }
    }

    return (
      <div className="details-bg-container">
        <h1 className="Your-Details">Your Details</h1>
        <p className="your-details-para">
          Enter your name and location details
        </p>
        <form
          className="your-details-form-container"
          onSubmit={onSubmitYourDetails}
        >
          <div className="your-details-input-container">
            <label className="your-details-label" htmlFor="name">
              Name
            </label>
            <div className="input-and-icon">
              <input
                type="text"
                id="name"
                onChange={onChangeYourDetailsName}
                value={name}
                className={`your-details-input ${nameError ? 'error' : ''}`}
                placeholder="Enter name"
                onBlur={onBlurName}
              />
              {nameError && <AiOutlineInfoCircle className="info-icon" />}
            </div>
            {nameError && <p className="error-para">{nameError}</p>}
          </div>
          <div className="your-details-input-container">
            <label className="your-details-label" htmlFor="startLocation">
              Start Location
            </label>
            <div className="input-and-icon">
              <input
                type="text"
                className={`your-details-input ${
                  startLocationError ? 'error' : ''
                }`}
                id="startLocation"
                value={startLocation}
                onChange={onChangeStartLocation}
                onBlur={onBlurStartLocation}
                placeholder="Enter start location"
              />
              {startLocationError && (
                <AiOutlineInfoCircle className="info-icon" />
              )}
            </div>
            {startLocationError && (
              <p className="error-para">{startLocationError}</p>
            )}
          </div>
          <div className="your-details-input-container">
            <label className="your-details-label" htmlFor="endLocation">
              End Location
            </label>
            <div className="input-and-icon">
              <input
                type="text"
                className={`your-details-input ${
                  endLocationError ? 'error' : ''
                }`}
                id="endLocation"
                value={endLocation}
                onChange={onChangeEndLocation}
                onBlur={onBlurEndLocation}
                placeholder="Enter end location"
              />
              {endLocationError && (
                <AiOutlineInfoCircle className="info-icon" />
              )}
            </div>
            {endLocationError && (
              <p className="error-para">{endLocationError}</p>
            )}
          </div>
          <div className="next-button-small">
            <button className="next-button" type="submit">
              Next
            </button>
          </div>
        </form>
      </div>
    )
  }

  renderDateSelection = value => {
    const {startDate, endDate, onToggleStartDate, onToggleEndDate} = value
    const {startDateError, endDateError} = this.state

    const onChangeStartDate = event => {
      onToggleStartDate(event.target.value)
      if (event.target.value.trim() !== '') {
        this.setState({startDateError: ''})
      }
    }
    const onChangeEndDate = event => {
      onToggleEndDate(event.target.value)
      if (event.target.value.trim() !== '') {
        this.setState({endDateError: ''})
      }
    }

    const onBlurStartDate = () => {
      if (startDate.trim() === '') {
        this.setState({startDateError: 'Select start date'})
      }
    }

    const onBlurEndDate = () => {
      if (endDate.trim() === '') {
        this.setState({endDateError: 'Select end date'})
      } else if (new Date(endDate) < new Date(startDate)) {
        this.setState({
          endDateError: 'The end date cannot be less than the start date',
        })
      } else {
        this.setState({endDateError: ''})
      }
    }

    const onSubmitSelectDate = event => {
      event.preventDefault()
      if (
        startDate.trim() !== '' &&
        endDate.trim() !== '' &&
        new Date(endDate) >= new Date(startDate)
      ) {
        this.setState({activeTripDetailsId: stepsList[2].stepId})
      } else {
        onBlurStartDate()
        onBlurEndDate()
      }
    }

    return (
      <div className="details-bg-container">
        <h1 className="date-selection-heading">Date Selection</h1>
        <p className="data-selection-para">Select your Start and End Date.</p>
        <form
          className="date-selection-form-container"
          onSubmit={onSubmitSelectDate}
        >
          <div className="date-selection-input-container">
            <label htmlFor="startDate" className="date-selection-label">
              Start Date
            </label>
            <input
              type="date"
              id="startDate"
              className={`date-selection-input ${
                startDateError ? 'error' : ''
              }`}
              value={startDate}
              onChange={onChangeStartDate}
              onBlur={onBlurStartDate}
            />
            {startDateError && <p className="error-para">{startDateError}</p>}
          </div>
          <div className="date-selection-input-container">
            <label htmlFor="endDate" className="date-selection-label">
              End Date
            </label>
            <input
              type="date"
              id="endDate"
              className={`date-selection-input ${endDateError ? 'error' : ''}`}
              value={endDate}
              onChange={onChangeEndDate}
              onBlur={onBlurEndDate}
            />
            {endDateError && <p className="error-para">{endDateError}</p>}
          </div>
          <div className="button-container-previous-next">
            <button
              className="previous-button"
              onClick={e => {
                e.preventDefault()
                this.setState({activeTripDetailsId: stepsList[0].stepId})
              }}
            >
              Previous
            </button>
            <button className="next-button" type="submit">
              Next
            </button>
          </div>
        </form>
      </div>
    )
  }

  renderGuests = value => {
    const {
      adult,
      children,
      infants,
      totalMember,
      onToggleTotalMember,
      onToggleAdult,
      onToggleAdultDecrement,
      onToggleChildren,
      onToggleInfants,
    } = value

    const onSubmitGuestDetails = e => {
      e.preventDefault()
      const total = adult + children + infants
      onToggleTotalMember(total)
      this.setState({activeTripDetailsId: stepsList[3].stepId})
    }
    return (
      <div className="details-bg-container">
        <h1 className="guest-heading">Guests</h1>
        <p className="guest-para">Select your Guests</p>
        <form className="guest-form-container" onSubmit={onSubmitGuestDetails}>
          <div className="passenger-container">
            <div>
              <h1 className="adults">Adults</h1>
              <p className="age-para">Age 13 or above</p>
            </div>
            <div className="age-button-container">
              <button
                className="age-button"
                onClick={e => {
                  e.preventDefault()
                  if (adult > 1) {
                    onToggleAdultDecrement()
                  }
                }}
              >
                -
              </button>
              <p>{adult}</p>
              <button
                className="age-button"
                onClick={e => {
                  e.preventDefault()
                  onToggleAdult(adult + 1)
                }}
              >
                +
              </button>
            </div>
          </div>
          <hr className="line" />
          <div className="passenger-container">
            <div>
              <h1 className="adults">Children</h1>
              <p className="age-para">Age 2-12</p>
            </div>
            <div className="age-button-container">
              <button
                className="age-button"
                onClick={e => {
                  e.preventDefault()
                  if (children > 0) {
                    onToggleChildren(children - 1)
                  }
                }}
              >
                -
              </button>
              <p>{children}</p>
              <button
                className="age-button"
                onClick={e => {
                  e.preventDefault()
                  onToggleChildren(children + 1)
                }}
              >
                +
              </button>
            </div>
          </div>
          <hr className="line" />
          <div className="passenger-container">
            <div>
              <h1 className="adults">Infants</h1>
              <p className="age-para">Under 2</p>
            </div>
            <div className="age-button-container">
              <button
                className="age-button"
                onClick={e => {
                  e.preventDefault()
                  if (infants > 0) {
                    onToggleInfants(infants - 1)
                  }
                }}
              >
                -
              </button>
              <p>{infants}</p>
              <button
                className="age-button"
                onClick={e => {
                  e.preventDefault()

                  onToggleInfants(infants + 1)
                }}
              >
                +
              </button>
            </div>
          </div>
          <div className="button-container-previous-next">
            <button
              className="previous-button"
              onClick={e => {
                e.preventDefault()
                this.setState({activeTripDetailsId: stepsList[1].stepId})
              }}
            >
              Previous
            </button>
            <button className="next-button" type="submit">
              Next
            </button>
          </div>
        </form>
      </div>
    )
  }

  renderTravelAssistance = value => {
    const {selectVehicle, onToggleSelectVehicle} = value
    const {checkBoxStatus} = this.state
    console.log('selectVehicle', selectVehicle)
    const onChangeCheckBoxStatus = event => {
      this.setState({checkBoxStatus: event.target.checked})

      if (!checkBoxStatus) {
        onToggleSelectVehicle('')
      }
    }

    const onChangeSelectValue = event => {
      onToggleSelectVehicle(event.target.value)
    }

    const onSubmitTravelAssistance = event => {
      event.preventDefault()
      const {selectVehicle} = value
      const {checkBoxStatus} = this.state

      if (checkBoxStatus && selectVehicle !== '') {
        this.setState({activeTripDetailsId: stepsList[4].stepId})
      } else {
        alert('select the vehicle')
      }
    }

    return (
      <div className="details-bg-container">
        <h1 className="travel-assistance-heading">Travel Assistance</h1>
        <p className="travel-assistance-para">Select your Travel Assistance.</p>
        <form
          className="travel-assistance-form-container"
          onSubmit={onSubmitTravelAssistance}
        >
          <div className="align-select-details">
            <div className="checkbox-travel-assitance-input">
              <input
                type="checkbox"
                id="travelAssistance"
                checked={checkBoxStatus}
                onChange={onChangeCheckBoxStatus}
              />
              <label
                className="travel-assistance-label"
                htmlFor="travelAssistance"
              >
                Travel Assistance
              </label>
            </div>
            {checkBoxStatus && (
              <div className="select-lable-and-input">
                <label
                  htmlFor="select-travel-assistance"
                  className="select-label"
                >
                  Travel Assistance
                </label>
                <select
                  className="select-input"
                  onChange={onChangeSelectValue}
                  id="select-travel-assistance"
                  value={selectVehicle}
                >
                  <option value="" disabled>
                    -- Select a vehicle --
                  </option>
                  {travelAssistanceList.map(each => (
                    <option
                      key={each.value}
                      className="select-item-element"
                      value={each.value}
                    >
                      {each.displayText}
                    </option>
                  ))}
                </select>
              </div>
            )}
            <div className="button-container-previous-next">
              <button
                className="previous-button"
                onClick={e => {
                  e.preventDefault()
                  this.setState({activeTripDetailsId: stepsList[2].stepId})
                }}
              >
                Previous
              </button>
              <button className="next-button" type="submit">
                Next
              </button>
            </div>
          </div>
        </form>
      </div>
    )
  }

  renderConfirmation = value => {
    const {
      name,
      startLocation,
      endLocation,
      startDate,
      endDate,
      totalMember,
      selectVehicle,
    } = value

    const onClickCancelButton = event => {
      const {
        onToggleName,
        onToggleStartLoaction,
        onToggleEndLocation,
        onToggleStartDate,
        onToggleEndDate,
        onToggleAdult,
        onToggleChildren,
        onToggleInfants,
        onToggleSelectVehicle,
        onToggleTotalMember,
        adult,
        children,
        infants,
      } = value
      event.preventDefault()
      this.setState({activeTripDetailsId: stepsList[0].stepId})
      onToggleName('')
      onToggleStartLoaction('')
      onToggleEndLocation('')
      onToggleStartDate('')
      onToggleEndDate('')
      onToggleChildren(0)
      onToggleInfants(0)
      onToggleSelectVehicle('')
      onToggleAdult(1)
      onToggleTotalMember('')
    }

    const onSubmitConfirmTrip = event => {
      event.preventDefault()
      const {
        name,
        startLocation,
        endLocation,
        startDate,
        endDate,
        totalMember,
        selectVehicle,
      } = value
      if (
        name.trim() !== '' &&
        startLocation.trim() !== '' &&
        endLocation.trim() !== '' &&
        startDate.trim() !== '' &&
        endDate.trim() !== '' &&
        totalMember &&
        selectVehicle.trim() !== ''
      ) {
        this.setState({activeTripDetailsId: 'Success'})
      } else {
        if (name.trim() === '') {
          this.setState({activeTripDetailsId: 'YOUR_DETAILS'})
        } else if (startLocation.trim() === '' || endLocation.trim() === '') {
          this.setState({activeTripDetailsId: 'YOUR_DETAILS'})
        } else if (
          startDate.trim() === '' ||
          endDate.trim() === '' ||
          new Date(endDate) < new Date(startDate)
        ) {
          this.setState({activeTripDetailsId: 'DATE_SELECTION'})
        } else if (!totalMember) {
          this.setState({activeTripDetailsId: 'GUESTS'})
        } else if (selectVehicle.trim() === '') {
          this.setState({activeTripDetailsId: 'TRAVEL_ASSISTANCE'})
        }
      }
    }

    return (
      <div className="details-bg-container">
        <h1 className="confirmation-heading">Confirmation</h1>
        <p className="confirmation-para">Confirm your details</p>
        <form
          className="confirmation-form-container"
          onSubmit={onSubmitConfirmTrip}
        >
          <div className="align-item-confirm-page">
            <p className="confirm-details-left-side">
              Name: <span className="span">{name}</span>
            </p>
            <p className="confirm-details-left-side">
              Start Location: <span className="span">{startLocation}</span>
            </p>
            <p className="confirm-details-left-side">
              End Location: <span className="span">{endLocation}</span>
            </p>
            <p className="confirm-details-left-side">
              Start Date: <span className="span">{startDate}</span>
            </p>
            <p className="confirm-details-left-side">
              End Date: <span className="span">{endDate}</span>
            </p>
            <p className="confirm-details-left-side">
              Guests: <span className="span">{totalMember}</span>
            </p>
            <p className="confirm-details-left-side">
              Travel Assistance: <span className="span">{selectVehicle}</span>
            </p>
            <div className="button-container-previous-next">
              <button className="previous-button" onClick={onClickCancelButton}>
                Cancel
              </button>
              <button className="confirm-button" type="submit">
                Confirm
              </button>
            </div>
          </div>
        </form>
      </div>
    )
  }

  renderSuccess = value => {
    const onClickBookNewTrip = () => {
      const {onToggleCartList, endLocation, startDate, endDate, name} = value
      const {
        onToggleName,
        onToggleStartLoaction,
        onToggleEndLocation,
        onToggleStartDate,
        onToggleEndDate,
        onToggleAdult,
        onToggleChildren,
        onToggleInfants,
        onToggleSelectVehicle,
        onToggleTotalMember,
        adult,
        children,
        infants,
      } = value
      const tripPlan = {
        id: v4(),
        endLocation,
        startDate,
        endDate,
        name,
      }
      onToggleCartList(tripPlan)
      this.setState({
        activeTripDetailsId: stepsList[0].stepId,
        checkBoxStatus: false,
      })

      onToggleName('')
      onToggleStartLoaction('')
      onToggleEndLocation('')
      onToggleStartDate('')
      onToggleEndDate('')
      onToggleChildren(0)
      onToggleInfants(0)
      onToggleSelectVehicle('')
      onToggleAdult(1)
      onToggleTotalMember('')
    }
    return (
      <div className="success-bg">
        <div className="success-page-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/travel-trip-steps-successfully-completed-img.png"
            className="success-image"
          />
          <h1 className="awesome">Awesome!</h1>
          <p className="success-para">Your booking has been confirmed.</p>
          <button
            className="book-a-new-trip-button"
            onClick={onClickBookNewTrip}
          >
            Book a New Trip
          </button>
        </div>
      </div>
    )
  }

  renderDetailsView = value => {
    const {activeTripDetailsId} = this.state
    switch (activeTripDetailsId) {
      case 'YOUR_DETAILS':
        return this.renderYourDetails(value)
      case 'DATE_SELECTION':
        return this.renderDateSelection(value)
      case 'GUESTS':
        return this.renderGuests(value)
      case 'TRAVEL_ASSISTANCE':
        return this.renderTravelAssistance(value)
      case 'CONFIRMATION':
        return this.renderConfirmation(value)
      case 'Success':
        return this.renderSuccess(value)
      default:
        return null
    }
  }

  onClickActiveTripDetailsId = id => {
    this.setState({activeTripDetailsId: id})
  }

  render() {
    const {activeTripDetailsId} = this.state
    console.log(activeTripDetailsId)
    return (
      <ReactContext.Consumer>
        {value => {
          const {name} = value

          return (
            <>
              <div className="booktrip-container">
                <Header />
                <div className="data-bg-container">
                  <ul className="data-details">
                    {stepsList.map((each, index) => {
                      const isActive = each.stepId === activeTripDetailsId
                      return (
                        <li
                          key={each.stepId}
                          className={`list-element ${
                            isActive ? 'activeTab' : ''
                          }`}
                          onClick={() =>
                            this.onClickActiveTripDetailsId(each.stepId)
                          }
                        >
                          <p>
                            <span
                              className={`activeTab-span ${
                                isActive ? 'active-index' : ''
                              }`}
                            >
                              {index + 1}
                            </span>
                            {each.displayText}
                          </p>
                        </li>
                      )
                    })}
                  </ul>
                  <div className="right-data-details-container">
                    {this.renderDetailsView(value)}
                  </div>
                </div>
              </div>
              <div className="only-small-device">
                <div className="small-device-activetab-result">
                  <ul className="data-details">
                    {stepsList.map(each => {
                      const isActive = each.stepId === activeTripDetailsId
                      return (
                        <li
                          key={each.stepId}
                          className="list-element"
                          onClick={() =>
                            this.onClickActiveTripDetailsId(each.stepId)
                          }
                        >
                          <hr
                            className={`line-to-active-tab ${
                              isActive ? 'activeTab' : ''
                            }`}
                          />
                        </li>
                      )
                    })}
                  </ul>
                  <div className="right-data-details-container">
                    {this.renderDetailsView(value)}
                  </div>
                </div>
                <div>
                  <MobileHeader />
                </div>
              </div>
            </>
          )
        }}
      </ReactContext.Consumer>
    )
  }
}

export default Copy

import {Component} from 'react'
import {Route, Switch, Redirect} from 'react-router-dom'
import ReactContext from './context/ReactContext'
import Home from './components/Home'
import Login from './components/Login'
import Mytrips from './components/Mytrips'
import BookTrip from './components/BookTrip'
import ProtectedRoute from './components/ProtectedRoute'
import NotFound from './components/NotFound'
import Header from './components/Header'
import Copy from './components/Copy'

import './App.css'

// Note: Use the lists in your code to pass the test cases
const stepsList = [
  {stepId: 'YOUR_DETAILS', displayText: 'Your Details'},
  {stepId: 'DATE_SELECTION', displayText: 'Date Selection'},
  {stepId: 'GUESTS', displayText: 'Guests'},
  {stepId: 'TRAVEL_ASSISTANCE', displayText: 'Travel Assistance'},
  {stepId: 'CONFIRMATION', displayText: 'Confirmation'},
]

const travelAssistanceList = [
  {value: 'car', displayText: 'Car'},
  {value: 'flight', displayText: 'Flight'},
  {value: 'bus', displayText: 'Bus'},
  {value: 'train', displayText: 'Train'},
]

class App extends Component {
  state = {
    name: '',
    startLocation: '',
    endLocation: '',
    startDate: '',
    endDate: '',
    adult: 1,
    children: 0,
    infants: 0,
    totalMember: '',
    selectVehicle: '',
    cartBookingDetailsList: [],
  }

  onToggleName = nameValue => {
    this.setState({name: nameValue})
  }
  onToggleStartLocation = locationValue => {
    this.setState({startLocation: locationValue})
  }

  onToggleEndLocation = endlocationvalue => {
    this.setState({endLocation: endlocationvalue})
  }

  onToggleStartDate = startingdate => {
    this.setState({startDate: startingdate})
  }

  onToggleEndDate = endingdate => {
    this.setState({endDate: endingdate})
  }
  onToggleAdult = value => {
    this.setState({adult: value})
  }

  onToggleAdultDecrement = () => {
    this.setState(prevState => ({adult: prevState.adult - 1}))
  }

  onToggleChildren = childernValue => {
    this.setState({children: childernValue})
  }
  onToggleInfants = infantsValue => {
    this.setState({infants: infantsValue})
  }
  onToggleTotalMember = totalValue => {
    this.setState({totalMember: totalValue})
  }

  onToggleSelectVehicle = vehicle => {
    this.setState({selectVehicle: vehicle})
  }

  onToggleCartList = tripPlan => {
    this.setState(prevState => {
      const isDuplicate = prevState.cartBookingDetailsList.some(
        eachTrip =>
          eachTrip.startDate === tripPlan.startDate &&
          eachTrip.endDate === tripPlan.endDate &&
          eachTrip.endLocation.toLowerCase() ===
            tripPlan.endLocation.toLowerCase() &&
          eachTrip.name.toLowerCase() === tripPlan.name.toLowerCase() &&
          eachTrip.id === tripPlan.id,
      )

      if (!isDuplicate) {
        return {
          cartBookingDetailsList: [
            ...prevState.cartBookingDetailsList,
            tripPlan,
          ],
        }
      }

      return null
    })
  }

  onToggleDelete = id => {
    this.setState(prevState => {
      const {cartBookingDetailsList} = prevState
      const filterData = cartBookingDetailsList.filter(each => each.id !== id)
      return {cartBookingDetailsList: filterData}
    })
  }

  render() {
    const {
      name,
      startLocation,
      endLocation,
      startDate,
      endDate,
      adult,
      children,
      infants,
      totalMember,
      selectVehicle,
      cartBookingDetailsList,
    } = this.state
    console.log('cartBookingDetailsList', cartBookingDetailsList)
    return (
      <ReactContext.Provider
        value={{
          name,
          startLocation,
          endLocation,
          startDate,
          endDate,
          adult,
          children,
          infants,
          totalMember,
          selectVehicle,
          cartBookingDetailsList,
          onToggleName: this.onToggleName,
          onToggleStartLocation: this.onToggleStartLocation,
          onToggleEndLocation: this.onToggleEndLocation,
          onToggleStartDate: this.onToggleStartDate,
          onToggleEndDate: this.onToggleEndDate,
          onToggleAdult: this.onToggleAdult,
          onToggleAdultDecrement: this.onToggleAdultDecrement,
          onToggleChildren: this.onToggleChildren,
          onToggleInfants: this.onToggleInfants,
          onToggleTotalMember: this.onToggleTotalMember,
          onToggleSelectVehicle: this.onToggleSelectVehicle,
          onToggleCartList: this.onToggleCartList,
          onToggleDelete: this.onToggleDelete,
        }}
      >
        <Switch>
          <Route exact path="/login" component={Login} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/my-trips" component={Mytrips} />
          <ProtectedRoute exact path="/book-a-new-trip" component={BookTrip} />
          <Route path="/not-found" component={NotFound} />
          <Redirect to="/not-found" />
        </Switch>
      </ReactContext.Provider>
    )
  }
}

export default App

import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
//import {FaEye, FaEyeSlash} from 'react-icons/fa'
import {Eye, EyeSlash} from 'iconsax-reactjs'
import './index.css'

class Login extends Component {
  state = {username: '', password: '', passwordVisible: false, errorMsg: ''}

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  renderUserName = () => {
    const {username} = this.state
    return (
      <>
        <label htmlFor="username" className="label">
          Username
        </label>
        <input
          type="text"
          id="username"
          onChange={this.onChangeUsername}
          value={username}
          className="input"
          placeholder="Username"
        />
      </>
    )
  }

  togglePassword = () => {
    this.setState(prev => ({passwordVisible: !prev.passwordVisible}))
  }

  renderPassword = () => {
    const {password, passwordVisible} = this.state
    return (
      <>
        <label htmlFor="password" className="label">
          Password
        </label>
        <div className="password-wrapper">
          <input
            type={passwordVisible ? 'text' : 'password'}
            value={password}
            onChange={e =>
              this.setState({password: e.target.value, errorMsg: ''})
            }
            className="input"
            placeholder="Password"
          />
          <span className="eye-icon" onClick={this.togglePassword}>
            {passwordVisible ? (
              <EyeSlash
                data-testid="show-password"
                size="20"
                varient="Linear"
              />
            ) : (
              <Eye size="20" varient="Linear" />
            )}
          </span>
        </div>
      </>
    )
  }

  onSuccessFunction = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    history.replace('/')
  }

  onFailureFunction = error => {
    this.setState({errorMsg: error})
  }

  onSubmitFunction = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    const data = await response.json()

    if (response.ok === true) {
      this.onSuccessFunction(data.jwt_token)
    } else {
      this.onFailureFunction(data.error_msg)
    }
  }

  render() {
    const {username, password, errorMsg} = this.state
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }

    return (
      <div className="login-bg-container">
        <div className="login-container">
          <h1 className="travel-trip">Travel Trip</h1>
          <form className="from-container" onSubmit={this.onSubmitFunction}>
            <div className="input-element-container">
              {this.renderUserName()}
            </div>
            <div className="input-element-container">
              {this.renderPassword()}
            </div>
            {errorMsg && <p className="error-msg">{errorMsg}</p>}
            <div className="login-button-container">
              <button className="login-button" type="submit">
                Login
              </button>
            </div>
          </form>
        </div>
      </div>
    )
  }
}

export default Login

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
        <p className="travel-trip-header">Travel Trip</p>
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
      <button className="logout-button" onClick={onClickLogout}>
        Logout
      </button>
    </div>
  )
}

export default withRouter(Header)

import './index.css'
import ReactContext from '../../context/ReactContext'
import {Link} from 'react-router-dom'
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
                  className="no-visit-image"
                />
                <h1 className="no-upcoming-trip">No upcoming trips.</h1>
                <p className="mytrip-para-empty">
                  When you book a trip, you will see your trip details here.
                </p>
                <Link to="/book-a-new-trip">
                  <button className="mytrip-book-button">
                    Book a New Trip
                  </button>
                </Link>
              </div>
            ) : (
              <div>
                <ul className="mytrip-list-element-container">
                  <li className="mytrip-heading">My Trips</li>
                  {cartBookingDetailsList.map(each => (
                    <li className="Mytrips-list-element">
                      <h1 className="mytrips-location">{each.endLocation}</h1>
                      <div>
                        <p className="mytrip-date">Date</p>
                        <p className="mytrip-start-end-date">
                          {each.startDate} to {each.endDate}
                        </p>
                      </div>

                      <button
                        className="mytrip-cancle-button"
                        onClick={() => {
                          onToggleDelete(each.id)
                        }}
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

import {Component} from 'react'
import ReactContext from '../../context/ReactContext'
import {AiOutlineInfoCircle} from 'react-icons/ai'
import Header from '../Header'
import {v4} from 'uuid'
import './index.css'
import MobileHeader from '../MobileHeader'

const stepsList = [
  {stepId: 'YOUR_DETAILS', displayText: 'Your Details'},
  {stepId: 'DATE_SELECTION', displayText: 'Date Selection'},
  {stepId: 'GUESTS', displayText: 'Guests'},
  {stepId: 'TRAVEL_ASSISTANCE', displayText: 'Travel Assistance'},
  {stepId: 'CONFIRMATION', displayText: 'Confirmation'},
]

const travelAssistanceList = [
  {value: 'car', displayText: 'Car'},
  {value: 'flight', displayText: 'Flight'},
  {value: 'bus', displayText: 'Bus'},
  {value: 'train', displayText: 'Train'},
]

class BookTrip extends Component {
  state = {
    activeTripDetailsId: stepsList[0].stepId,
    nameError: '',
    startLocationError: '',
    endLocationError: '',
    startDateError: '',
    endDateError: '',
    checkBoxStatus: false,
  }

  renderYourDetails = value => {
    const {
      name,
      onToggleName,
      onToggleStartLocation,
      startLocation,
      onToggleEndLocation,
      endLocation,
    } = value

    const {nameError, startLocationError, endLocationError} = this.state

    const onChangeYourDetailsName = event => {
      onToggleName(event.target.value)
      if (event.target.value.trim() !== '') {
        this.setState({nameError: ''})
      }
    }

    const onChangeStartLocation = event => {
      onToggleStartLocation(event.target.value)
      if (event.target.value.trim() !== '') {
        this.setState({startLocationError: ''})
      }
    }

    const onChangeEndLocation = event => {
      onToggleEndLocation(event.target.value)
      if (event.target.value.trim() !== '') {
        this.setState({endLocationError: ''})
      }
    }

    const onBlurName = () => {
      const {nameError} = this.state

      if (name.trim() === '') {
        this.setState({nameError: 'Enter your name'})
      }
    }

    const onBlurStartLocation = () => {
      if (startLocation.trim() === '') {
        this.setState({startLocationError: 'Enter your start location'})
      }
    }
    const onBlurEndLocation = () => {
      if (endLocation.trim() === '') {
        this.setState({endLocationError: 'Enter your end location'})
      }
    }

    const onSubmitYourDetails = event => {
      event.preventDefault()
      if (
        name.trim() !== '' &&
        startLocation.trim() !== '' &&
        endLocation.trim() !== ''
      ) {
        this.setState({activeTripDetailsId: stepsList[1].stepId})
      } else {
        onBlurName()
        onBlurEndLocation()
        onBlurStartLocation()
      }
    }

    return (
      <div className="details-bg-container">
        <h1 className="Your-Details">Your Details</h1>
        <p className="your-details-para">
          Enter your name and location details
        </p>
        <form
          className="your-details-form-container"
          onSubmit={onSubmitYourDetails}
        >
          <div className="your-details-input-container">
            <label className="your-details-label" htmlFor="name">
              Name
            </label>
            <div className="input-and-icon">
              <input
                type="text"
                id="name"
                onChange={onChangeYourDetailsName}
                value={name}
                className={`your-details-input ${nameError ? 'error' : ''}`}
                placeholder="Enter name"
                onBlur={onBlurName}
              />
              {nameError && <AiOutlineInfoCircle className="info-icon" />}
            </div>
            {nameError && <p className="error-para">{nameError}</p>}
          </div>
          <div className="your-details-input-container">
            <label className="your-details-label" htmlFor="startLocation">
              Start Location
            </label>
            <div className="input-and-icon">
              <input
                type="text"
                className={`your-details-input ${
                  startLocationError ? 'error' : ''
                }`}
                id="startLocation"
                value={startLocation}
                onChange={onChangeStartLocation}
                onBlur={onBlurStartLocation}
                placeholder="Enter start location"
              />
              {startLocationError && (
                <AiOutlineInfoCircle className="info-icon" />
              )}
            </div>
            {startLocationError && (
              <p className="error-para">{startLocationError}</p>
            )}
          </div>
          <div className="your-details-input-container">
            <label className="your-details-label" htmlFor="endLocation">
              End Location
            </label>
            <div className="input-and-icon">
              <input
                type="text"
                className={`your-details-input ${
                  endLocationError ? 'error' : ''
                }`}
                id="endLocation"
                value={endLocation}
                onChange={onChangeEndLocation}
                onBlur={onBlurEndLocation}
                placeholder="Enter end location"
              />
              {endLocationError && (
                <AiOutlineInfoCircle className="info-icon" />
              )}
            </div>
            {endLocationError && (
              <p className="error-para">{endLocationError}</p>
            )}
          </div>
          <div className="next-button-small">
            <button className="next-button" type="submit">
              Next
            </button>
          </div>
        </form>
      </div>
    )
  }

  renderDateSelection = value => {
    const {startDate, endDate, onToggleStartDate, onToggleEndDate} = value
    const {startDateError, endDateError} = this.state

    const onChangeStartDate = event => {
      onToggleStartDate(event.target.value)
      if (event.target.value.trim() !== '') {
        this.setState({startDateError: ''})
      }
    }
    const onChangeEndDate = event => {
      onToggleEndDate(event.target.value)
      if (event.target.value.trim() !== '') {
        this.setState({endDateError: ''})
      }
    }

    const onBlurStartDate = () => {
      if (startDate.trim() === '') {
        this.setState({startDateError: 'Select start date'})
      }
    }

    const onBlurEndDate = () => {
      if (endDate.trim() === '') {
        this.setState({endDateError: 'Select end date'})
      } else if (new Date(endDate) < new Date(startDate)) {
        this.setState({
          endDateError: 'The end date cannot be less than the start date',
        })
      } else {
        this.setState({endDateError: ''})
      }
    }

    const onSubmitSelectDate = event => {
      event.preventDefault()
      if (
        startDate.trim() !== '' &&
        endDate.trim() !== '' &&
        new Date(endDate) >= new Date(startDate)
      ) {
        this.setState({activeTripDetailsId: stepsList[2].stepId})
      } else {
        onBlurStartDate()
        onBlurEndDate()
      }
    }

    return (
      <div className="details-bg-container">
        <h1 className="date-selection-heading">Date Selection</h1>
        <p className="data-selection-para">Select your Start and End Date.</p>
        <form
          className="date-selection-form-container"
          onSubmit={onSubmitSelectDate}
        >
          <div className="date-selection-input-container">
            <label htmlFor="startDate" className="date-selection-label">
              Start Date
            </label>
            <input
              type="date"
              id="startDate"
              className={`date-selection-input ${
                startDateError ? 'error' : ''
              }`}
              value={startDate}
              onChange={onChangeStartDate}
              onBlur={onBlurStartDate}
            />
            {startDateError && <p className="error-para">{startDateError}</p>}
          </div>
          <div className="date-selection-input-container">
            <label htmlFor="endDate" className="date-selection-label">
              End Date
            </label>
            <input
              type="date"
              id="endDate"
              className={`date-selection-input ${endDateError ? 'error' : ''}`}
              value={endDate}
              onChange={onChangeEndDate}
              onBlur={onBlurEndDate}
            />
            {endDateError && <p className="error-para">{endDateError}</p>}
          </div>
          <div className="button-container-previous-next">
            <button
              className="previous-button"
              onClick={e => {
                e.preventDefault()
                this.setState({activeTripDetailsId: stepsList[0].stepId})
              }}
            >
              Previous
            </button>
            <button className="next-button" type="submit">
              Next
            </button>
          </div>
        </form>
      </div>
    )
  }

  renderGuests = value => {
    const {
      adult,
      children,
      infants,
      totalMember,
      onToggleTotalMember,
      onToggleAdult,
      onToggleAdultDecrement,
      onToggleChildren,
      onToggleInfants,
    } = value

    const onSubmitGuestDetails = e => {
      e.preventDefault()
      const total = adult + children + infants
      onToggleTotalMember(total)
      this.setState({activeTripDetailsId: stepsList[3].stepId})
    }
    return (
      <div className="details-bg-container">
        <h1 className="guest-heading">Guests</h1>
        <p className="guest-para">Select your Guests</p>
        <form className="guest-form-container" onSubmit={onSubmitGuestDetails}>
          <div className="passenger-container">
            <div>
              <h1 className="adults">Adults</h1>
              <p className="age-para">Age 13 or above</p>
            </div>
            <div className="age-button-container">
              <button
                className="age-button"
                onClick={e => {
                  e.preventDefault()
                  if (adult > 1) {
                    onToggleAdultDecrement()
                  }
                }}
              >
                -
              </button>
              <p>{adult}</p>
              <button
                className="age-button"
                onClick={e => {
                  e.preventDefault()
                  onToggleAdult(adult + 1)
                }}
              >
                +
              </button>
            </div>
          </div>
          <hr className="line" />
          <div className="passenger-container">
            <div>
              <h1 className="adults">Children</h1>
              <p className="age-para">Age 2-12</p>
            </div>
            <div className="age-button-container">
              <button
                className="age-button"
                onClick={e => {
                  e.preventDefault()
                  if (children > 0) {
                    onToggleChildren(children - 1)
                  }
                }}
              >
                -
              </button>
              <p>{children}</p>
              <button
                className="age-button"
                onClick={e => {
                  e.preventDefault()
                  onToggleChildren(children + 1)
                }}
              >
                +
              </button>
            </div>
          </div>
          <hr className="line" />
          <div className="passenger-container">
            <div>
              <h1 className="adults">Infants</h1>
              <p className="age-para">Under 2</p>
            </div>
            <div className="age-button-container">
              <button
                className="age-button"
                onClick={e => {
                  e.preventDefault()
                  if (infants > 0) {
                    onToggleInfants(infants - 1)
                  }
                }}
              >
                -
              </button>
              <p>{infants}</p>
              <button
                className="age-button"
                onClick={e => {
                  e.preventDefault()

                  onToggleInfants(infants + 1)
                }}
              >
                +
              </button>
            </div>
          </div>
          <div className="button-container-previous-next">
            <button
              className="previous-button"
              onClick={e => {
                e.preventDefault()
                this.setState({activeTripDetailsId: stepsList[1].stepId})
              }}
            >
              Previous
            </button>
            <button className="next-button" type="submit">
              Next
            </button>
          </div>
        </form>
      </div>
    )
  }

  renderTravelAssistance = value => {
    const {selectVehicle, onToggleSelectVehicle} = value
    const {checkBoxStatus} = this.state
    console.log('selectVehicle', selectVehicle)
    const onChangeCheckBoxStatus = event => {
      this.setState({checkBoxStatus: event.target.checked})

      if (!checkBoxStatus) {
        onToggleSelectVehicle('')
      }
    }

    const onChangeSelectValue = event => {
      onToggleSelectVehicle(event.target.value)
    }

    const onSubmitTravelAssistance = event => {
      event.preventDefault()
      const {selectVehicle} = value
      const {checkBoxStatus} = this.state

      if (checkBoxStatus && selectVehicle !== '') {
        this.setState({activeTripDetailsId: stepsList[4].stepId})
      } else {
        alert('select the vehicle')
      }
    }

    return (
      <div className="details-bg-container">
        <h1 className="travel-assistance-heading">Travel Assistance</h1>
        <p className="travel-assistance-para">Select your Travel Assistance.</p>
        <form
          className="travel-assistance-form-container"
          onSubmit={onSubmitTravelAssistance}
        >
          <div className="align-select-details">
            <div className="checkbox-travel-assitance-input">
              <input
                type="checkbox"
                id="travelAssistance"
                checked={checkBoxStatus}
                onChange={onChangeCheckBoxStatus}
              />
              <label
                className="travel-assistance-label"
                htmlFor="travelAssistance"
              >
                Travel Assistance
              </label>
            </div>
            {checkBoxStatus && (
              <div className="select-lable-and-input">
                <label
                  htmlFor="select-travel-assistance"
                  className="select-label"
                >
                  Travel Assistance
                </label>
                <select
                  className="select-input"
                  onChange={onChangeSelectValue}
                  id="select-travel-assistance"
                  value={selectVehicle}
                >
                  <option value="" disabled>
                    -- Select a vehicle --
                  </option>
                  {travelAssistanceList.map(each => (
                    <option
                      key={each.value}
                      className="select-item-element"
                      value={each.value}
                    >
                      {each.displayText}
                    </option>
                  ))}
                </select>
              </div>
            )}
            <div className="button-container-previous-next">
              <button
                className="previous-button"
                onClick={e => {
                  e.preventDefault()
                  this.setState({activeTripDetailsId: stepsList[2].stepId})
                }}
              >
                Previous
              </button>
              <button className="next-button" type="submit">
                Next
              </button>
            </div>
          </div>
        </form>
      </div>
    )
  }

  renderConfirmation = value => {
    const {
      name,
      startLocation,
      endLocation,
      startDate,
      endDate,
      totalMember,
      selectVehicle,
    } = value

    const onClickCancelButton = event => {
      const {
        onToggleName,
        onToggleStartLocation,
        onToggleEndLocation,
        onToggleStartDate,
        onToggleEndDate,
        onToggleAdult,
        onToggleChildren,
        onToggleInfants,
        onToggleSelectVehicle,
        onToggleTotalMember,
        adult,
        children,
        infants,
      } = value
      event.preventDefault()
      this.setState({activeTripDetailsId: stepsList[0].stepId})
      onToggleName('')
      onToggleStartLocation('')
      onToggleEndLocation('')
      onToggleStartDate('')
      onToggleEndDate('')
      onToggleChildren(0)
      onToggleInfants(0)
      onToggleSelectVehicle('')
      onToggleAdult(1)
      onToggleTotalMember('')
    }

    const onSubmitConfirmTrip = event => {
      event.preventDefault()
      const {
        name,
        startLocation,
        endLocation,
        startDate,
        endDate,
        totalMember,
        selectVehicle,
      } = value
      if (
        name.trim() !== '' &&
        startLocation.trim() !== '' &&
        endLocation.trim() !== '' &&
        startDate.trim() !== '' &&
        endDate.trim() !== '' &&
        totalMember &&
        selectVehicle.trim() !== ''
      ) {
        this.setState({activeTripDetailsId: 'Success'})
      } else {
        if (name.trim() === '') {
          this.setState({activeTripDetailsId: 'YOUR_DETAILS'})
        } else if (startLocation.trim() === '' || endLocation.trim() === '') {
          this.setState({activeTripDetailsId: 'YOUR_DETAILS'})
        } else if (
          startDate.trim() === '' ||
          endDate.trim() === '' ||
          new Date(endDate) < new Date(startDate)
        ) {
          this.setState({activeTripDetailsId: 'DATE_SELECTION'})
        } else if (!totalMember) {
          this.setState({activeTripDetailsId: 'GUESTS'})
        } else if (selectVehicle.trim() === '') {
          this.setState({activeTripDetailsId: 'TRAVEL_ASSISTANCE'})
        }
      }
    }

    return (
      <div className="details-bg-container">
        <h1 className="confirmation-heading">Confirmation</h1>
        <p className="confirmation-para">Confirm your details</p>
        <form
          className="confirmation-form-container"
          onSubmit={onSubmitConfirmTrip}
        >
          <div className="align-item-confirm-page">
            <p className="confirm-details-left-side">
              Name: <span className="span">{name}</span>
            </p>
            <p className="confirm-details-left-side">
              Start Location: <span className="span">{startLocation}</span>
            </p>
            <p className="confirm-details-left-side">
              End Location: <span className="span">{endLocation}</span>
            </p>
            <p className="confirm-details-left-side">
              Start Date: <span className="span">{startDate}</span>
            </p>
            <p className="confirm-details-left-side">
              End Date: <span className="span">{endDate}</span>
            </p>
            <p className="confirm-details-left-side">
              Guests: <span className="span">{totalMember}</span>
            </p>
            <p className="confirm-details-left-side">
              Travel Assistance: <span className="span">{selectVehicle}</span>
            </p>
            <div className="button-container-previous-next">
              <button className="previous-button" onClick={onClickCancelButton}>
                Cancel
              </button>
              <button className="confirm-button" type="submit">
                Confirm
              </button>
            </div>
          </div>
        </form>
      </div>
    )
  }

  renderSuccess = value => {
    const onClickBookNewTrip = () => {
      const {onToggleCartList, endLocation, startDate, endDate, name} = value
      const {
        onToggleName,
        onToggleStartLocation,
        onToggleEndLocation,
        onToggleStartDate,
        onToggleEndDate,
        onToggleAdult,
        onToggleChildren,
        onToggleInfants,
        onToggleSelectVehicle,
        onToggleTotalMember,
        adult,
        children,
        infants,
      } = value
      const tripPlan = {
        id: v4(),
        endLocation,
        startDate,
        endDate,
        name,
      }
      onToggleCartList(tripPlan)
      this.setState({
        activeTripDetailsId: stepsList[0].stepId,
        checkBoxStatus: false,
      })

      onToggleName('')
      onToggleStartLocation('')
      onToggleEndLocation('')
      onToggleStartDate('')
      onToggleEndDate('')
      onToggleChildren(0)
      onToggleInfants(0)
      onToggleSelectVehicle('')
      onToggleAdult(1)
      onToggleTotalMember('')
    }
    return (
      <div className="success-bg">
        <div className="success-page-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/travel-trip-steps-successfully-completed-img.png"
            className="success-image"
          />
          <h1 className="awesome">Awesome!</h1>
          <p className="success-para">Your booking has been confirmed.</p>
          <button
            className="book-a-new-trip-button"
            onClick={onClickBookNewTrip}
          >
            Book a New Trip
          </button>
        </div>
      </div>
    )
  }

  renderDetailsView = value => {
    const {activeTripDetailsId} = this.state
    switch (activeTripDetailsId) {
      case 'YOUR_DETAILS':
        return this.renderYourDetails(value)
      case 'DATE_SELECTION':
        return this.renderDateSelection(value)
      case 'GUESTS':
        return this.renderGuests(value)
      case 'TRAVEL_ASSISTANCE':
        return this.renderTravelAssistance(value)
      case 'CONFIRMATION':
        return this.renderConfirmation(value)
      case 'Success':
        return this.renderSuccess(value)
      default:
        return null
    }
  }

  onClickActiveTripDetailsId = id => {
    this.setState({activeTripDetailsId: id})
  }

  render() {
    const {activeTripDetailsId} = this.state
    console.log(activeTripDetailsId)
    return (
      <ReactContext.Consumer>
        {value => {
          const {name} = value

          return (
            <>
              <div className="booktrip-container">
                <Header />
                <div className="data-bg-container">
                  <ul className="data-details">
                    {stepsList.map((each, index) => {
                      const isActive = each.stepId === activeTripDetailsId
                      return (
                        <li
                          key={each.stepId}
                          className={`list-element ${
                            isActive ? 'activeTab' : ''
                          }`}
                          onClick={() =>
                            this.onClickActiveTripDetailsId(each.stepId)
                          }
                        >
                          <p>
                            <span
                              className={`activeTab-span ${
                                isActive ? 'active-index' : ''
                              }`}
                            >
                              {index + 1}
                            </span>
                            {each.displayText}
                          </p>
                        </li>
                      )
                    })}
                  </ul>
                  <div className="right-data-details-container">
                    {this.renderDetailsView(value)}
                  </div>
                </div>
              </div>
              <div className="only-small-device">
                <div className="small-device-activetab-result">
                  <ul className="data-details">
                    {stepsList.map(each => {
                      const isActive = each.stepId === activeTripDetailsId
                      return (
                        <li
                          key={each.stepId}
                          className="list-element"
                          onClick={() =>
                            this.onClickActiveTripDetailsId(each.stepId)
                          }
                        >
                          <hr
                            className={`line-to-active-tab ${
                              isActive ? 'activeTab' : ''
                            }`}
                          />
                        </li>
                      )
                    })}
                  </ul>
                  <div className="right-data-details-container">
                    {this.renderDetailsView(value)}
                  </div>
                </div>
                <div>
                  <MobileHeader />
                </div>
              </div>
            </>
          )
        }}
      </ReactContext.Consumer>
    )
  }
}

export default BookTrip
