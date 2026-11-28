export type Flight = {
  id: string
  airline: string
  flightNumber: string
  from: string
  to: string
  fromCode: string
  toCode: string
  departure: string
  arrival: string
  duration: string
  aircraft: string
  price: number
  baggage: string
  cabin: string
  stops: number
  rating: number
  cityFrom: string
  cityTo: string
  image: string
}

export type Airport = {
  code: string
  city: string
  country: string
  name: string
}

export type Destination = {
  slug: string
  city: string
  country: string
  image: string
  region: string
  priceFrom: number
  description: string
  bestTime: string
  duration: string
}

export type Seat = {
  id: string
  row: number
  column: string
  status: 'available' | 'selected' | 'occupied' | 'blocked'
  type: 'standard' | 'premium' | 'extra-legroom'
  price: number
}

export type ServiceOption = {
  id: string
  title: string
  description: string
  price: number
  icon: string
}

export type Passenger = {
  id: string
  firstName: string
  lastName: string
  dateOfBirth: string
  gender: string
  nationality: string
  passportNumber: string
  passportExpiry: string
  phone: string
  email: string
  type: 'adult' | 'child' | 'infant'
}

export type Booking = {
  id: string
  route: string
  date: string
  status: 'Upcoming' | 'Completed' | 'Cancelled'
  seat: string
  price: number
  passengers: number
}

export type SearchFilters = {
  from: string
  to: string
  departure: string
  returnDate: string
  adults: number
  children: number
  infants: number
  cabin: string
  tripType: 'one-way' | 'round' | 'multi'
}
