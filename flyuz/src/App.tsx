import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from './routes/AppRoutes';
import { AuthProvider } from './hooks/useAuth';
import { BookingProvider } from './hooks/useBooking';
import { UIProvider } from './store/uiStore';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <BookingProvider>
          <UIProvider>
            <AppRoutes />
          </UIProvider>
        </BookingProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;