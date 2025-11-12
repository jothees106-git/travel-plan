import {Component} from 'react'
import {AiOutlineInfoCircle} from 'react-icons/ai'
import {v4} from 'uuid'
import ReactContext from '../../context/ReactContext'
import Header from '../Header'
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
      // const {nameError} = this.state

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
        <h1 className="Your-Details" data-testid="your-details-head">
          Your Details
        </h1>
        <p className="your-details-para" data-testid="your-details-para">
          Enter your name and location details
        </p>
        <form
          className="your-details-form-container"
          onSubmit={onSubmitYourDetails}
        >
          <div className="your-details-input-container">
            <label
              className="your-details-label"
              htmlFor="name"
              data-testid="name-label"
            >
              Name
            </label>
            <div className="input-and-icon">
              <input
                data-testid="name"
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
            {nameError && (
              <p className="error-para" data-testid="name-error">
                {nameError}
              </p>
            )}
          </div>
          <div className="your-details-input-container">
            <label
              className="your-details-label"
              htmlFor="startLocation"
              data-testid="start-location-label"
            >
              Start Location
            </label>
            <div className="input-and-icon">
              <input
                data-testid="start-location"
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
              <p className="error-para" data-testid="start-location-eeor">
                {startLocationError}
              </p>
            )}
          </div>
          <div className="your-details-input-container">
            <label
              className="your-details-label"
              htmlFor="endLocation"
              data-testid="end-location-label"
            >
              End Location
            </label>
            <div className="input-and-icon">
              <input
                data-testid="end-location"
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
              <p className="error-para" data-testid="end-location-error">
                {endLocationError}
              </p>
            )}
          </div>
          <div className="next-button-small">
            <button
              className="next-button"
              type="submit"
              data-testid="next-your-details"
            >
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
        <h1 className="date-selection-heading" data-testid="date-selection">
          Date Selection
        </h1>
        <p className="data-selection-para" data-testid="date-selection- para">
          Select your Start and End Date.
        </p>
        <form
          className="date-selection-form-container"
          onSubmit={onSubmitSelectDate}
        >
          <div className="date-selection-input-container">
            <label htmlFor="startDate" className="date-selection-label">
              Start Date
            </label>
            <input
              data-testid="start-date"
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
              data-testid="end-date"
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
              type="button"
              className="previous-button"
              onClick={e => {
                e.preventDefault()
                this.setState({activeTripDetailsId: stepsList[0].stepId})
              }}
            >
              Previous
            </button>
            <button
              className="next-button"
              type="submit"
              data-testid="next-date-selection"
            >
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
        <h1 className="guest-heading" data-testid="guest-head">
          Guests
        </h1>
        <p className="guest-para" data-testid="guest-para">
          Select your Guests
        </p>
        <form className="guest-form-container" onSubmit={onSubmitGuestDetails}>
          <div className="passenger-container">
            <div>
              <h1 className="adults" data-testid="adult">
                Adults
              </h1>
              <p className="age-para" data-testid="adult-para">
                Age 13 or above
              </p>
            </div>
            <div className="age-button-container">
              <button
                type="button"
                data-testid="age-decrement-adult"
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
                type="button"
                data-testid="age-increment"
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
              <h1 className="adults" data-testid="children-head">
                Children
              </h1>
              <p className="age-para" data-testid="children-para">
                Age 2-12
              </p>
            </div>
            <div className="age-button-container">
              <button
                type="button"
                data-testid="children-decrement"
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
              <p data-testid="children-para">{children}</p>
              <button
                type="button"
                data-testid="children-increment"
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
              <h1 className="adults" data-testid="infants">
                Infants
              </h1>
              <p className="age-para" data-testid="infants-para">
                Under 2
              </p>
            </div>
            <div className="age-button-container">
              <button
                type="button"
                className="age-button"
                data-testid="infants-decrement"
                onClick={e => {
                  e.preventDefault()
                  if (infants > 0) {
                    onToggleInfants(infants - 1)
                  }
                }}
              >
                -
              </button>
              <p data-testid="infant-para">{infants}</p>
              <button
                type="button"
                className="age-button"
                data-testid="infant-increment"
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
              type="button"
              className="previous-button"
              onClick={e => {
                e.preventDefault()
                this.setState({activeTripDetailsId: stepsList[1].stepId})
              }}
            >
              Previous
            </button>
            <button
              className="next-button"
              type="submit"
              data-testid="next-guests"
            >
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
      // const {selectVehicle} = value
      // const {checkBoxStatus} = this.state

      if (checkBoxStatus && selectVehicle !== '') {
        this.setState({activeTripDetailsId: stepsList[4].stepId})
      }
    }

    return (
      <div className="details-bg-container">
        <h1
          className="travel-assistance-heading"
          data-testid="travel-assistance-heading"
        >
          Travel Assistance
        </h1>
        <p
          className="travel-assistance-para"
          data-testid="travel-assistance-para"
        >
          Select your Travel Assistance.
        </p>
        <form
          className="travel-assistance-form-container"
          onSubmit={onSubmitTravelAssistance}
        >
          <div className="align-select-details">
            <div className="checkbox-travel-assitance-input">
              <input
                type="checkbox"
                data-testid="checkbox"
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
              <div
                className="select-lable-and-input"
                data-testid="select-container"
              >
                <label
                  data-testid="select-label"
                  htmlFor="select-travel-assistance"
                  className="select-label"
                >
                  Travel Assistance
                </label>
                <select
                  data-testid="select-input"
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
                type="button"
                className="previous-button"
                onClick={e => {
                  e.preventDefault()
                  this.setState({activeTripDetailsId: stepsList[2].stepId})
                }}
              >
                Previous
              </button>
              <button
                className="next-button"
                type="submit"
                data-testid="select-travle"
              >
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
      } else if (name.trim() === '') {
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

    return (
      <div className="details-bg-container">
        <h1 className="confirmation-heading" data-testid="conformation">
          Confirmation
        </h1>
        <p className="confirmation-para" data-testid="confrm-your-detils">
          Confirm your details
        </p>
        <form
          className="confirmation-form-container"
          onSubmit={onSubmitConfirmTrip}
        >
          <div className="align-item-confirm-page">
            <p className="confirm-details-left-side" data-testid="name-confirm">
              Name: <span className="span">{name}</span>
            </p>
            <p
              className="confirm-details-left-side"
              data-testid="startlocation-confirm"
            >
              Start Location: <span className="span">{startLocation}</span>
            </p>
            <p
              className="confirm-details-left-side"
              data-testid="endLocation-confirm"
            >
              End Location: <span className="span">{endLocation}</span>
            </p>
            <p
              className="confirm-details-left-side"
              data-testid="startDate-confirm"
            >
              Start Date: <span className="span">{startDate}</span>
            </p>
            <p
              className="confirm-details-left-side"
              data-testid="endDate-confirm"
            >
              End Date: <span className="span">{endDate}</span>
            </p>
            <p className="confirm-details-left-side" data-testid="total-guest">
              Guests: <span className="span">{totalMember}</span>
            </p>
            <p
              className="confirm-details-left-side"
              data-testid="selectVehicle"
            >
              Travel Assistance: <span className="span">{selectVehicle}</span>
            </p>
            <div className="button-container-previous-next">
              <button
                className="previous-button"
                onClick={onClickCancelButton}
                type="button"
              >
                Cancel
              </button>
              <button
                className="confirm-button"
                type="submit"
                data-testid="confirm"
              >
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
            alt="success"
          />
          <h1 className="awesome" data-testid="awesome">
            Awesome!
          </h1>
          <p className="success-para" data-testid="awesome-para">
            Your booking has been confirmed.
          </p>
          <button
            type="button"
            data-testid="awesome-button"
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
        {value => (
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
        )}
      </ReactContext.Consumer>
    )
  }
}

export default BookTrip
