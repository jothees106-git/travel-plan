import React from 'react'

const ReactContext = React.createContext({
  name: '',
  startLocation: '',
  endLocation: '',
  startDate: '',
  endDate: '',
  adult: '',
  children: '',
  infants: '',
  totalMember: '',
  selectVehicle: '',
  cartBookingDetailsList: [],
  onToggleCartList: () => {},
  onToggleSelectVehicle: () => {},
  onToggleTotalMember: () => {},
  onToggleAdult: () => {},
  onToggleAdultDecrement: () => {},
  onToggleChildren: () => {},
  onToggleInfants: () => {},
  onToggleStartDate: () => {},
  onToggleEndDate: () => {},
  onToggleEndLocation: () => {},
  onToggleStartLocation: () => {},
  onToggleName: () => {},
  onToggleDelete: () => {},
})

export default ReactContext
