import { Routes, Route } from 'react-router-dom';
import { Home } from '../pages';
import { PageContainer } from '../components/layout';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<PageContainer><Home /></PageContainer>} />
      <Route path="/flights" element={<PageContainer>Flights Page</PageContainer>} />
      <Route path="/destinations" element={<PageContainer>Destinations Page</PageContainer>} />
      <Route path="/destinations/:id" element={<PageContainer>Destination Details</PageContainer>} />
      <Route path="/about" element={<PageContainer>About Page</PageContainer>} />
      <Route path="/contact" element={<PageContainer>Contact Page</PageContainer>} />
      <Route path="/faq" element={<PageContainer>FAQ Page</PageContainer>} />
      <Route path="/login" element={<PageContainer showHeader={false} showFooter={false}>Login Page</PageContainer>} />
      <Route path="/register" element={<PageContainer showHeader={false} showFooter={false}>Register Page</PageContainer>} />
      <Route path="/my-bookings" element={<PageContainer>My Bookings</PageContainer>} />
      <Route path="/profile" element={<PageContainer>Profile Page</PageContainer>} />
      <Route path="/booking/*" element={<PageContainer>Booking Flow</PageContainer>} />
      <Route path="/admin/*" element={<PageContainer>Admin Dashboard</PageContainer>} />
      <Route path="*" element={<PageContainer>404 Page</PageContainer>} />
    </Routes>
  );
}