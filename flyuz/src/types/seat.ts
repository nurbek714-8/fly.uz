export type SeatStatus = 'available' | 'selected' | 'occupied' | 'blocked';

export type SeatType = 'standard' | 'premium' | 'extra-legroom';

export interface Seat {
  id: string;
  row: number;
  column: string;
  type: SeatType;
  status: SeatStatus;
  price: number;
  passengerId?: string;
  features?: SeatFeature[];
}

export type SeatFeature = 'window' | 'aisle' | 'exit-row' | 'bulkhead' | 'power-outlet' | 'extra-legroom';

export interface SeatMap {
  aircraft: string;
  rows: number;
  columns: string[];
  seats: Seat[];
  deck?: number;
}

export interface SeatSelectionState {
  selectedSeats: Record<string, string>;
  passengerSeats: Record<string, string>;
  totalSeatFee: number;
}

export interface SeatLegendItem {
  status: SeatStatus | SeatType;
  label: string;
  color: string;
  description?: string;
}

export const SEAT_COLUMNS = ['A', 'B', 'C', 'D', 'E', 'F'];
export const AISLE_AFTER_COLUMN = 'C';

export const SEAT_TYPE_CONFIG: Record<SeatType, { color: string; label: string; priceMultiplier: number }> = {
  standard: { color: '#94a3b8', label: 'Standart', priceMultiplier: 0 },
  premium: { color: '#f59e0b', label: 'Premium', priceMultiplier: 1.5 },
  'extra-legroom': { color: '#3b82f6', label: 'Keng o\'rindiq', priceMultiplier: 1.2 },
};

export const SEAT_STATUS_CONFIG: Record<SeatStatus, { color: string; label: string; cursor: string }> = {
  available: { color: '#ffffff', label: 'Bo\'sh', cursor: 'pointer' },
  selected: { color: '#3b82f6', label: 'Tanlangan', cursor: 'pointer' },
  occupied: { color: '#94a3b8', label: 'Band', cursor: 'not-allowed' },
  blocked: { color: '#64748b', label: 'Bloklangan', cursor: 'not-allowed' },
};