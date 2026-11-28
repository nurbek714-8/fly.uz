export type PassengerType = 'adult' | 'child' | 'infant';

export type Gender = 'male' | 'female' | 'other';

export type Title = 'mr' | 'mrs' | 'ms' | 'dr' | 'prof';

export interface Passenger {
  id: string;
  type: PassengerType;
  title: Title;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: Gender;
  nationality: string;
  passportNumber: string;
  passportExpiry: string;
  passportIssuingCountry: string;
  email?: string;
  phone?: string;
  frequentFlyerNumber?: string;
  knownTravelerNumber?: string;
  redressNumber?: string;
  specialAssistance?: string;
  seatId?: string;
  baggage?: BaggageSelection;
  meals?: MealSelection[];
  addons?: AddonSelection[];
}

export interface BaggageSelection {
  carryOn: boolean;
  checkedWeight: number;
  price: number;
}

export interface MealSelection {
  type: string;
  price: number;
}

export interface AddonSelection {
  id: string;
  name: string;
  price: number;
}

export interface PassengerFormData {
  title: Title;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: Gender;
  nationality: string;
  passportNumber: string;
  passportExpiry: string;
  passportIssuingCountry: string;
  email: string;
  phone: string;
}

export const PASSENGER_TITLES: { value: Title; label: string }[] = [
  { value: 'mr', label: 'Mr.' },
  { value: 'mrs', label: 'Mrs.' },
  { value: 'ms', label: 'Ms.' },
  { value: 'dr', label: 'Dr.' },
  { value: 'prof', label: 'Prof.' },
];

export const GENDERS: { value: Gender; label: string }[] = [
  { value: 'male', label: 'Erkak' },
  { value: 'female', label: 'Ayol' },
  { value: 'other', label: 'Boshqa' },
];

export const PASSENGER_TYPE_LABELS: Record<PassengerType, string> = {
  adult: 'Yosh katta',
  child: 'Bolalar',
  infant: 'Chaqaloq',
};

export const MIN_AGE_ADULT = 12;
export const MAX_AGE_CHILD = 11;
export const MAX_AGE_INFANT = 1;