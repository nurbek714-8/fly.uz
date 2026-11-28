import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Booking, Flight, Passenger, SearchFilters, ServiceOption } from '../types'

type AuthUser = {
  name: string
  email: string
}

type RegisteredUser = AuthUser & {
  password: string
}

interface AppState {
  darkMode: boolean
  language: 'uz' | 'ru' | 'en'
  user: AuthUser | null
  registeredUsers: RegisteredUser[]
  search: SearchFilters
  selectedFlight: Flight | null
  selectedSeatIds: string[]
  selectedSeatsByPassenger: Record<number, string>
  passengers: Passenger[]
  services: ServiceOption[]
  bookings: Booking[]
  setLanguage: (language: 'uz' | 'ru' | 'en') => void
  setSearch: (search: SearchFilters) => void
  setSelectedFlight: (flight: Flight | null) => void
  setSelectedSeatIds: (seatIds: string[] | ((current: string[]) => string[])) => void
  setSelectedSeatsByPassenger: (value: Record<number, string>) => void
  setPassengers: (passengers: Passenger[]) => void
  setServices: (services: ServiceOption[]) => void
  addBooking: (booking: Booking) => void
  registerUser: (user: RegisteredUser) => boolean
  login: (email: string, password: string) => boolean
  logout: () => void
  toggleDarkMode: () => void
  clearBooking: () => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      darkMode: false,
      language: 'uz',
      user: null,
      registeredUsers: [],
      search: {
        from: 'TAS',
        to: 'DXB',
        departure: '2026-10-10',
        returnDate: '2026-10-20',
        adults: 1,
        children: 0,
        infants: 0,
        cabin: 'Economy',
        tripType: 'round',
      },
      selectedFlight: null,
      selectedSeatIds: [],
      selectedSeatsByPassenger: {},
      passengers: [],
      services: [],
      bookings: [
        { id: 'FU-2026-83921', route: 'TAS → DXB', date: '2026-10-10', status: 'Upcoming', seat: '12A', price: 395, passengers: 1 },
        { id: 'FU-2026-32411', route: 'TAS → IST', date: '2026-09-15', status: 'Completed', seat: '7C', price: 260, passengers: 1 },
      ],
      setLanguage: (language) => set({ language }),
      setSearch: (search) => set({ search }),
      setSelectedFlight: (flight) => set({ selectedFlight: flight }),
      setSelectedSeatIds: (seatIds) => set((state) => ({
        selectedSeatIds: typeof seatIds === 'function' ? seatIds(state.selectedSeatIds) : seatIds,
      })),
      setSelectedSeatsByPassenger: (value) => set({ selectedSeatsByPassenger: value }),
      setPassengers: (passengers) => set({ passengers }),
      setServices: (services) => set({ services }),
      addBooking: (booking) => set((state) => ({ bookings: [booking, ...state.bookings] })),
      registerUser: (user) => {
        const exists = useAppStore.getState().registeredUsers.some(
          (registered) => registered.email.toLowerCase() === user.email.toLowerCase(),
        )
        if (exists) return false
        set((state) => ({
          registeredUsers: [...state.registeredUsers, user],
          user: { name: user.name, email: user.email },
        }))
        return true
      },
      login: (email, password) => {
        const registered = useAppStore.getState().registeredUsers.find(
          (user) => user.email.toLowerCase() === email.toLowerCase() && user.password === password,
        )
        if (!registered) return false
        set({ user: { name: registered.name, email: registered.email } })
        return true
      },
      logout: () => set({ user: null }),
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
      clearBooking: () => set({ selectedFlight: null, selectedSeatIds: [], selectedSeatsByPassenger: {}, passengers: [], services: [] }),
    }),
    { name: 'flyuz-storage' },
  ),
)
