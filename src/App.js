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
  onToggleStartLocation = (locationValue) => {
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
