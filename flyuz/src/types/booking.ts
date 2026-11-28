import type { Flight } from './flight';
import type { Passenger } from './passenger';
import type { Seat } from './seat';
import type { Currency } from './flight';

export interface Addon {
  id: string;
  name: string;
  description: string;
  icon: string;
  price: number;
  category: AddonCategory;
  available: boolean;
}

export type AddonCategory = 'baggage' | 'meal' | 'seat' | 'insurance' | 'priority' | 'lounge' | 'other';

export interface SelectedAddon {
  addonId: string;
  passengerId?: string;
  quantity: number;
  price: number;
}

export interface PriceBreakdown {
  baseFare: number;
  seatFees: number;
  baggageFees: number;
  mealFees: number;
  addonFees: number;
  taxes: number;
  discounts: number;
  total: number;
  currency: Currency;
}

export interface Booking {
  id: string;
  userId?: string;
  flight: Flight;
  passengers: Passenger[];
  seats: Seat[];
  selectedAddons: SelectedAddon[];
  priceBreakdown: PriceBreakdown;
  contactInfo: ContactInfo;
  billingInfo?: BillingInfo;
  paymentInfo?: PaymentInfo;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  bookingReference: string;
  createdAt: string;
  updatedAt: string;
  expiresAt?: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  countryCode: string;
}

export interface BillingInfo {
  firstName: string;
  lastName: string;
  country: string;
  city: string;
  address: string;
  postalCode: string;
  companyName?: string;
  taxNumber?: string;
}

export interface PaymentInfo {
  method: PaymentMethod;
  cardLast4?: string;
  cardBrand?: string;
  transactionId?: string;
  paidAt?: string;
}

export type PaymentMethod = 'card' | 'payme' | 'click' | 'uzum' | 'apple-pay' | 'google-pay';

export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'expired' | 'completed';

export type PaymentStatus = 'pending' | 'processing' | 'success' | 'failed' | 'refunded';

export interface BookingStep {
  id: string;
  label: string;
  completed: boolean;
  current: boolean;
  optional?: boolean;
}

export const BOOKING_STEPS: BookingStep[] = [
  { id: 'flight', label: 'Reys', completed: false, current: true },
  { id: 'seats', label: 'O\'rindiq', completed: false, current: false },
  { id: 'passengers', label: 'Yo\'lovchilar', completed: false, current: false },
  { id: 'addons', label: 'Xizmatlar', completed: false, current: false, optional: true },
  { id: 'checkout', label: 'To\'lov', completed: false, current: false },
];

export interface BookingFlowState {
  currentStep: number;
  flightId?: string;
  selectedSeats: Record<string, string>;
  passengers: Passenger[];
  selectedAddons: SelectedAddon[];
  contactInfo: ContactInfo;
  billingInfo?: BillingInfo;
  paymentMethod?: PaymentMethod;
  completedSteps: string[];
}