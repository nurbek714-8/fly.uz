import type { Destination, Flight, Seat, ServiceOption } from '../types'
import seoulImage from '../assets/destinations/seoul.jpg'
import bangkokImage from '../assets/destinations/bangkok.jpg'

export const mockAirlines = [
  'Qanot Sharq',
  'Turkish Airlines',
  'Emirates',
  'Flydubai',
  'LOT Polish Airlines',
  'Etihad',
  'Qatar Airways',
  'British Airways',
  'Lufthansa',
  'Singapore Airlines',
]

export const airports = [
  { code: 'TAS', city: 'Tashkent', country: 'Uzbekistan', name: 'Tashkent International Airport' },
  { code: 'DXB', city: 'Dubai', country: 'UAE', name: 'Dubai International Airport' },
  { code: 'IST', city: 'Istanbul', country: 'Türkiye', name: 'Istanbul Airport' },
  { code: 'SEL', city: 'Seoul', country: 'South Korea', name: 'Incheon Airport' },
  { code: 'LHR', city: 'London', country: 'United Kingdom', name: 'Heathrow Airport' },
  { code: 'CDG', city: 'Paris', country: 'France', name: 'Charles de Gaulle' },
  { code: 'BKK', city: 'Bangkok', country: 'Thailand', name: 'Suvarnabhumi Airport' },
  { code: 'FCO', city: 'Rome', country: 'Italy', name: 'Fiumicino Airport' },
  { code: 'JFK', city: 'New York', country: 'USA', name: 'John F. Kennedy' },
]

export const mockFlights: Flight[] = [
  { id: 'F-101', airline: 'Qanot Sharq', flightNumber: 'HH-201', from: 'Tashkent', to: 'Dubai', fromCode: 'TAS', toCode: 'DXB', departure: '2026-10-10T08:30:00', arrival: '2026-10-10T11:50:00', duration: '3h 20m', aircraft: 'Airbus A321', price: 320, baggage: '23 kg', cabin: 'Economy', stops: 0, rating: 4.8, cityFrom: 'Tashkent', cityTo: 'Dubai', image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80' },
  { id: 'F-102', airline: 'Turkish Airlines', flightNumber: 'TK-215', from: 'Tashkent', to: 'Istanbul', fromCode: 'TAS', toCode: 'IST', departure: '2026-10-12T09:15:00', arrival: '2026-10-12T12:40:00', duration: '3h 25m', aircraft: 'Boeing 737', price: 290, baggage: '23 kg', cabin: 'Economy', stops: 0, rating: 4.7, cityFrom: 'Tashkent', cityTo: 'Istanbul', image: 'https://images.unsplash.com/photo-1529074963764-98f45c47344b?auto=format&fit=crop&w=1200&q=80' },
  { id: 'F-103', airline: 'Emirates', flightNumber: 'EK-302', from: 'Tashkent', to: 'Dubai', fromCode: 'TAS', toCode: 'DXB', departure: '2026-10-10T15:10:00', arrival: '2026-10-10T18:30:00', duration: '3h 20m', aircraft: 'Boeing 777', price: 410, baggage: '32 kg', cabin: 'Business', stops: 0, rating: 4.9, cityFrom: 'Tashkent', cityTo: 'Dubai', image: 'https://images.unsplash.com/photo-1542296332-2e0975e0067d?auto=format&fit=crop&w=1200&q=80' },
  { id: 'F-104', airline: 'Qatar Airways', flightNumber: 'QR-120', from: 'Tashkent', to: 'London', fromCode: 'TAS', toCode: 'LHR', departure: '2026-10-14T06:50:00', arrival: '2026-10-14T12:00:00', duration: '5h 10m', aircraft: 'Airbus A350', price: 540, baggage: '32 kg', cabin: 'Premium Economy', stops: 1, rating: 4.9, cityFrom: 'Tashkent', cityTo: 'London', image: 'https://images.unsplash.com/photo-1517479149777-5f3b1511d5ad?auto=format&fit=crop&w=1200&q=80' },
  { id: 'F-105', airline: 'Lufthansa', flightNumber: 'LH-401', from: 'Tashkent', to: 'Paris', fromCode: 'TAS', toCode: 'CDG', departure: '2026-10-11T12:15:00', arrival: '2026-10-11T17:05:00', duration: '4h 50m', aircraft: 'Airbus A320', price: 470, baggage: '23 kg', cabin: 'Economy', stops: 0, rating: 4.7, cityFrom: 'Tashkent', cityTo: 'Paris', image: 'https://images.unsplash.com/photo-1503220317375-aaad61436b1b?auto=format&fit=crop&w=1200&q=80' },
  { id: 'F-106', airline: 'Singapore Airlines', flightNumber: 'SQ-513', from: 'Tashkent', to: 'Bangkok', fromCode: 'TAS', toCode: 'BKK', departure: '2026-10-16T19:20:00', arrival: '2026-10-17T01:05:00', duration: '5h 45m', aircraft: 'Airbus A330', price: 510, baggage: '23 kg', cabin: 'Economy', stops: 1, rating: 4.8, cityFrom: 'Tashkent', cityTo: 'Bangkok', image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80' },
  { id: 'F-107', airline: 'British Airways', flightNumber: 'BA-188', from: 'Tashkent', to: 'Rome', fromCode: 'TAS', toCode: 'FCO', departure: '2026-10-18T07:30:00', arrival: '2026-10-18T11:30:00', duration: '4h 00m', aircraft: 'Boeing 787', price: 430, baggage: '23 kg', cabin: 'Economy', stops: 0, rating: 4.6, cityFrom: 'Tashkent', cityTo: 'Rome', image: 'https://images.unsplash.com/photo-1501446529957-6226bd447c46?auto=format&fit=crop&w=1200&q=80' },
  { id: 'F-108', airline: 'Etihad', flightNumber: 'EY-441', from: 'Tashkent', to: 'New York', fromCode: 'TAS', toCode: 'JFK', departure: '2026-10-20T23:00:00', arrival: '2026-10-21T07:15:00', duration: '8h 15m', aircraft: 'Boeing 787', price: 820, baggage: '32 kg', cabin: 'Business', stops: 1, rating: 4.9, cityFrom: 'Tashkent', cityTo: 'New York', image: 'https://images.unsplash.com/photo-1530521954074-e64f6810b32d?auto=format&fit=crop&w=1200&q=80' },
]

export const mockDestinations: Destination[] = [
  { slug: 'dubai', city: 'Dubai', country: 'UAE', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80', region: 'Middle East', priceFrom: 320, description: 'Modern skyscrapers, luxury shopping and warm sea breeze.', bestTime: 'October–April', duration: '3h 20m', },
  { slug: 'istanbul', city: 'Istanbul', country: 'Türkiye', image: 'https://images.unsplash.com/photo-1527838832700-5059252407fa?auto=format&fit=crop&w=1200&q=80', region: 'Europe', priceFrom: 290, description: 'A city where Europe and Asia meet, full of history and flavour.', bestTime: 'May–June', duration: '3h 25m', },
  { slug: 'london', city: 'London', country: 'United Kingdom', image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80', region: 'Europe', priceFrom: 540, description: 'World-class museums, shopping and iconic red buses.', bestTime: 'June–August', duration: '5h 10m', },
  { slug: 'paris', city: 'Paris', country: 'France', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80', region: 'Europe', priceFrom: 470, description: 'A romantic city with historic charm and world-famous cuisine.', bestTime: 'April–June', duration: '4h 50m', },
  { slug: 'seoul', city: 'Seoul', country: 'South Korea', image: seoulImage, region: 'Asia', priceFrom: 620, description: 'Tech-powered streets, K-pop culture and lively neighborhoods.', bestTime: 'March–May', duration: '6h 45m', },
  { slug: 'rome', city: 'Rome', country: 'Italy', image: 'https://images.unsplash.com/photo-1525874684015-58379d421a52?auto=format&fit=crop&w=1200&q=80', region: 'Europe', priceFrom: 430, description: 'Ancient landmarks, piazzas, and timeless Italian cuisine.', bestTime: 'April–June', duration: '4h 00m', },
  { slug: 'bangkok', city: 'Bangkok', country: 'Thailand', image: bangkokImage, region: 'Asia', priceFrom: 510, description: 'Vibrant markets, temples and a lively night scene.', bestTime: 'November–February', duration: '5h 45m', },
  { slug: 'new-york', city: 'New York', country: 'USA', image: 'https://images.unsplash.com/photo-1499092346589-b9b6be3e94b2?auto=format&fit=crop&w=1200&q=80', region: 'North America', priceFrom: 820, description: 'Empire State energy, streets, and unforgettable city views.', bestTime: 'April–June', duration: '8h 15m', },
]

export const mockServices: ServiceOption[] = [
  { id: 'baggage-10', title: '10 kg', description: 'Cabin baggage', price: 15, icon: 'bag' },
  { id: 'baggage-20', title: '20 kg', description: 'Checked baggage', price: 35, icon: 'bag' },
  { id: 'baggage-30', title: '30 kg', description: 'Premium baggage', price: 60, icon: 'bag' },
  { id: 'meal-standard', title: 'Standard meal', description: 'Light meal included', price: 18, icon: 'meal' },
  { id: 'meal-vegetarian', title: 'Vegetarian', description: 'Fresh vegetarian menu', price: 22, icon: 'meal' },
  { id: 'meal-halal', title: 'Halal meal', description: 'Fresh halal snack box', price: 20, icon: 'meal' },
  { id: 'priority-boarding', title: 'Priority boarding', description: 'Board earlier and avoid lines', price: 25, icon: 'star' },
  { id: 'insurance', title: 'Travel insurance', description: 'Coverage for cancellations and delays', price: 42, icon: 'shield' },
  { id: 'lounge', title: 'Lounge access', description: 'Comfortable airport lounge', price: 55, icon: 'chair' },
]

const seatColumns = ['A', 'B', 'C', 'D', 'E', 'F']

export const createSeatMap = (): Seat[] => {
  const seats: Seat[] = []
  for (let row = 1; row <= 30; row += 1) {
    for (const column of seatColumns) {
      const id = `${row}${column}`
      let status: Seat['status'] = 'available'
      let type: Seat['type'] = 'standard'
      let price = 0

      if ((row === 4 && column === 'C') || (row === 8 && column === 'E') || (row === 12 && column === 'B') || (row === 18 && column === 'D')) {
        status = 'occupied'
      } else if ((row === 6 && column === 'A') || (row === 10 && column === 'F') || (row === 16 && column === 'C')) {
        status = 'blocked'
      } else if ((row + column.length) % 7 === 0) {
        type = 'premium'
        price = 25
      } else if ((row + column.charCodeAt(0)) % 11 === 0) {
        type = 'extra-legroom'
        price = 35
      }

      seats.push({ id, row, column, status, type, price })
    }
  }
  return seats
}

export const defaultSearch = {
  from: 'TAS',
  to: 'DXB',
  departure: '2026-10-10',
  returnDate: '2026-10-20',
  adults: 1,
  children: 0,
  infants: 0,
  cabin: 'Economy',
  tripType: 'round',
}
