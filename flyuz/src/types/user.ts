export type UserRole = 'user' | 'admin' | 'agent';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar?: string;
  nationality?: string;
  dateOfBirth?: string;
  gender?: 'male' | 'female' | 'other';
  passportNumber?: string;
  passportExpiry?: string;
  savedPassengers: SavedPassenger[];
  paymentMethods: PaymentMethod[];
  preferences: UserPreferences;
  createdAt: string;
  updatedAt: string;
  lastLoginAt?: string;
}

export interface SavedPassenger {
  id: string;
  type: 'adult' | 'child' | 'infant';
  title: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  nationality: string;
  passportNumber: string;
  passportExpiry: string;
  passportIssuingCountry: string;
  frequentFlyerNumber?: string;
  knownTravelerNumber?: string;
  redressNumber?: string;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'payme' | 'click' | 'uzum';
  cardLast4?: string;
  cardBrand?: string;
  cardExpiry?: string;
  isDefault: boolean;
  nickname?: string;
}

export interface UserPreferences {
  language: Language;
  currency: Currency;
  notifications: NotificationSettings;
  theme: 'light' | 'dark' | 'system';
}

export type Language = 'uz' | 'ru' | 'en';

export type Currency = 'UZS' | 'USD' | 'EUR';

export interface NotificationSettings {
  email: boolean;
  sms: boolean;
  push: boolean;
  priceAlerts: boolean;
  flightUpdates: boolean;
  promotions: boolean;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  agreeToTerms: boolean;
}

export interface ForgotPasswordData {
  email: string;
}

export interface ResetPasswordData {
  token: string;
  password: string;
  confirmPassword: string;
}