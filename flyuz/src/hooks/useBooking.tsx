import { createContext, useContext, type ReactNode } from 'react';
import { useBookingStore } from '../store';
import type { Passenger, SelectedAddon, ContactInfo, BillingInfo, Flight, Seat, PriceBreakdown } from '../types';
import type { PaymentMethod } from '../types/booking';

interface BookingContextType {
  currentStep: number;
  flightId: string | undefined;
  selectedSeats: Record<string, string>;
  passengers: Passenger[];
  selectedAddons: SelectedAddon[];
  contactInfo: ContactInfo;
  billingInfo: BillingInfo | undefined;
  paymentMethod: PaymentMethod | undefined;
  completedSteps: string[];
  setFlight: (flight: Flight) => void;
  setSelectedSeats: (seats: Record<string, string>) => void;
  selectSeat: (passengerId: string, seatId: string) => void;
  deselectSeat: (passengerId: string) => void;
  setPassengers: (passengers: Passenger[]) => void;
  updatePassenger: (id: string, data: Partial<Passenger>) => void;
  setSelectedAddons: (addons: SelectedAddon[]) => void;
  toggleAddon: (addonId: string, passengerId?: string) => void;
  setContactInfo: (info: ContactInfo) => void;
  setBillingInfo: (info: BillingInfo) => void;
  setPaymentMethod: (method: PaymentMethod) => void;
  setCurrentStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  completeStep: (stepId: string) => void;
  calculatePrice: () => PriceBreakdown;
  resetBooking: () => void;
}

const BookingContext = createContext<BookingContextType | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const {
    currentStep,
    flightId,
    selectedSeats,
    passengers,
    selectedAddons,
    contactInfo,
    billingInfo,
    paymentMethod,
    completedSteps,
    setFlight,
    setSelectedSeats,
    selectSeat,
    deselectSeat,
    setPassengers,
    updatePassenger,
    setSelectedAddons,
    toggleAddon,
    setContactInfo,
    setBillingInfo,
    setPaymentMethod,
    setCurrentStep,
    nextStep,
    prevStep,
    completeStep,
    calculatePrice,
    resetBooking,
  } = useBookingStore();

  const value: BookingContextType = {
    currentStep,
    flightId,
    selectedSeats,
    passengers,
    selectedAddons,
    contactInfo,
    billingInfo,
    paymentMethod,
    completedSteps,
    setFlight,
    setSelectedSeats,
    selectSeat,
    deselectSeat,
    setPassengers,
    updatePassenger,
    setSelectedAddons,
    toggleAddon,
    setContactInfo,
    setBillingInfo,
    setPaymentMethod,
    setCurrentStep,
    nextStep,
    prevStep,
    completeStep,
    calculatePrice,
    resetBooking,
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
}