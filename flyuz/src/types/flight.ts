export interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
  timezone: string;
}

export interface Airline {
  code: string;
  name: string;
  logo: string;
  country: string;
}

export interface Flight {
  id: string;
  airline: Airline;
  flightNumber: string;
  from: Airport;
  to: Airport;
  departure: string;
  arrival: string;
  duration: number;
  aircraft: string;
  price: number;
  currency: Currency;
  baggage: BaggageInfo;
  stops: number;
  stopDetails?: StopDetail[];
  cabinClass: CabinClass;
  refundPolicy: RefundPolicy;
  changePolicy: ChangePolicy;
  meal: MealType;
  status: FlightStatus;
  seatsAvailable: number;
  seats?: import('./seat').Seat[];
}

export interface StopDetail {
  airport: Airport;
  arrival: string;
  departure: string;
  duration: number;
}

export interface BaggageInfo {
  carryOn: number;
  checked: number;
  weight: number;
}

export type CabinClass = 'economy' | 'premium-economy' | 'business' | 'first';

export type FlightStatus = 'scheduled' | 'delayed' | 'cancelled' | 'boarding' | 'departed' | 'arrived';

export type MealType = 'none' | 'standard' | 'vegetarian' | 'halal' | 'kosher' | 'kids';

export interface RefundPolicy {
  refundable: boolean;
  fee?: number;
  deadlineHours?: number;
  description: string;
}

export interface ChangePolicy {
  changeable: boolean;
  fee?: number;
  deadlineHours?: number;
  description: string;
}

export interface SearchParams {
  tripType: TripType;
  from: string;
  to: string;
  departureDate: string;
  returnDate?: string;
  adults: number;
  children: number;
  infants: number;
  cabinClass: CabinClass;
}

export type TripType = 'one-way' | 'round-trip' | 'multi-city';

export interface FlightFilters {
  stops: number[];
  airlines: string[];
  departureTimeRange: [number, number];
  arrivalTimeRange: [number, number];
  priceRange: [number, number];
  durationRange: [number, number];
  baggage: boolean;
  cabinClass: CabinClass[];
}

export type SortOption = 'cheapest' | 'fastest' | 'best' | 'departure';

export interface SearchResult {
  flights: Flight[];
  total: number;
  filters: FlightFilters;
  sort: SortOption;
}

export type Currency = 'UZS' | 'USD' | 'EUR';

export interface CurrencyRate {
  code: Currency;
  rate: number;
  symbol: string;
  locale: string;
}