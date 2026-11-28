import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { useEffect } from 'react'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { Home } from './pages/Home'
import { Flights } from './pages/Flights'
import { FlightDetailsPage } from './pages/FlightDetails'
import { SeatSelection } from './pages/SeatSelection'
import { PassengerInformation } from './pages/PassengerInformation'
import { Addons } from './pages/Addons'
import { Checkout } from './pages/Checkout'
import { Payment } from './pages/Payment'
import { BookingSuccess } from './pages/BookingSuccess'
import { ETicket } from './pages/ETicket'
import { MyBookings } from './pages/MyBookings'
import { BookingDetails } from './pages/BookingDetails'
import { Profile } from './pages/Profile'
import { Login } from './pages/Login'
import { Register } from './pages/Register'
import { Destinations } from './pages/Destinations'
import { DestinationDetails } from './pages/DestinationDetails'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { FAQ } from './pages/FAQ'
import { Terms } from './pages/Terms'
import { Privacy } from './pages/Privacy'
import { ForgotPassword } from './pages/ForgotPassword'
import { Dashboard } from './admin/Dashboard'
import { AdminFlights } from './admin/Flights'
import { AdminBookings } from './pages/AdminBookings'
import { NotFound } from './pages/NotFound'
import { useAppStore } from './store/appStore'

function App() {
  const darkMode = useAppStore((state) => state.darkMode)
  const language = useAppStore((state) => state.language)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
    document.documentElement.lang = language
  }, [darkMode, language])

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
        <Header />
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/flights" element={<Flights />} />
            <Route path="/flight/:id" element={<FlightDetailsPage />} />
            <Route path="/booking/:bookingId/seats" element={<SeatSelection />} />
            <Route path="/booking/:bookingId/passengers" element={<PassengerInformation />} />
            <Route path="/booking/:bookingId/addons" element={<Addons />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/booking/success/:bookingId" element={<BookingSuccess />} />
            <Route path="/booking/e-ticket/:bookingId" element={<ETicket />} />
            <Route path="/my-bookings" element={<MyBookings />} />
            <Route path="/booking/details/:id" element={<BookingDetails />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/destinations/:slug" element={<DestinationDetails />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/admin" element={<Dashboard />} />
            <Route path="/admin/flights" element={<AdminFlights />} />
            <Route path="/admin/bookings" element={<AdminBookings />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
