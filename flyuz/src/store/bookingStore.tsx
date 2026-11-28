import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type {
  Flight,
  Passenger,
  SelectedAddon,
  ContactInfo,
  BillingInfo,
  BookingFlowState,
  PriceBreakdown,
  Addon,
} from '../types';
import type { PaymentMethod } from '../types/booking';

interface BookingStore extends BookingFlowState {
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
  loadFromStorage: () => void;
}

const initialState: BookingFlowState = {
  currentStep: 0,
  selectedSeats: {},
  passengers: [],
  selectedAddons: [],
  contactInfo: {
    email: '',
    phone: '',
    countryCode: '+998',
  },
  completedSteps: [],
};

export const useBookingStore = create<BookingStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      setFlight: (flight) => {
        set({ flightId: flight.id });
        get().loadFromStorage();
      },

      setSelectedSeats: (seats) => {
        set({ selectedSeats: seats });
      },

      selectSeat: (passengerId, seatId) => {
        const { selectedSeats } = get();
        const newSeats = { ...selectedSeats };

        Object.keys(newSeats).forEach((pId) => {
          if (newSeats[pId] === seatId) {
            delete newSeats[pId];
          }
        });

        newSeats[passengerId] = seatId;
        set({ selectedSeats: newSeats });
      },

      deselectSeat: (passengerId) => {
        const { selectedSeats } = get();
        const newSeats = { ...selectedSeats };
        delete newSeats[passengerId];
        set({ selectedSeats: newSeats });
      },

      setPassengers: (passengers) => {
        set({ passengers });
      },

      updatePassenger: (id, data) => {
        const { passengers } = get();
        set({
          passengers: passengers.map((p) => (p.id === id ? { ...p, ...data } : p)),
        });
      },

      setSelectedAddons: (addons) => {
        set({ selectedAddons: addons });
      },

      toggleAddon: (addonId, passengerId) => {
        const { selectedAddons } = get();
        const existing = selectedAddons.find(
          (a) => a.addonId === addonId && a.passengerId === passengerId
        );

        if (existing) {
          set({
            selectedAddons: selectedAddons.filter((a) => a !== existing),
          });
        } else {
          const addon = getAddonById(addonId);
          if (addon) {
            set({
              selectedAddons: [
                ...selectedAddons,
                {
                  addonId,
                  passengerId,
                  quantity: 1,
                  price: addon.price,
                },
              ],
            });
          }
        }
      },

      setContactInfo: (info) => {
        set({ contactInfo: info });
      },

      setBillingInfo: (info) => {
        set({ billingInfo: info });
      },

      setPaymentMethod: (method: PaymentMethod | undefined) => {
        set({ paymentMethod: method });
      },

      setCurrentStep: (step) => {
        set({ currentStep: step });
      },

      nextStep: () => {
        const { currentStep } = get();
        if (currentStep < 4) {
          set({ currentStep: currentStep + 1 });
        }
      },

      prevStep: () => {
        const { currentStep } = get();
        if (currentStep > 0) {
          set({ currentStep: currentStep - 1 });
        }
      },

      completeStep: (stepId) => {
        const { completedSteps } = get();
        if (!completedSteps.includes(stepId)) {
          set({ completedSteps: [...completedSteps, stepId] });
        }
      },

      calculatePrice: () => {
        const { flightId, selectedSeats, passengers, selectedAddons } = get();
        const flight = getFlightById(flightId || '');

        if (!flight) {
          return {
            baseFare: 0,
            seatFees: 0,
            baggageFees: 0,
            mealFees: 0,
            addonFees: 0,
            taxes: 0,
            discounts: 0,
            total: 0,
            currency: 'UZS',
          };
        }

        const baseFare = flight.price * passengers.length;
        const seatFees = Object.values(selectedSeats).reduce((sum, seatId) => {
          const seat = flight.seats?.find((s) => s.id === seatId);
          return sum + (seat?.price || 0);
        }, 0);

        const addonFees = selectedAddons.reduce((sum, a) => sum + a.price * a.quantity, 0);
        const taxes = Math.round((baseFare + seatFees + addonFees) * 0.1);

        return {
          baseFare,
          seatFees,
          baggageFees: 0,
          mealFees: 0,
          addonFees,
          taxes,
          discounts: 0,
          total: baseFare + seatFees + addonFees + taxes,
          currency: 'USD',
        };
      },

      resetBooking: () => {
        set(initialState);
        localStorage.removeItem('flyuz-booking');
      },

      loadFromStorage: () => {
        // Handled by persist middleware
      },
    }),
    {
      name: 'flyuz-booking',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        flightId: state.flightId,
        selectedSeats: state.selectedSeats,
        passengers: state.passengers,
        selectedAddons: state.selectedAddons,
        contactInfo: state.contactInfo,
        billingInfo: state.billingInfo,
        paymentMethod: state.paymentMethod,
        currentStep: state.currentStep,
        completedSteps: state.completedSteps,
      }),
    }
  )
);

function getFlightById(id: string): Flight | undefined {
  return undefined;
}

function getAddonById(id: string): Addon | undefined {
  return undefined;
}