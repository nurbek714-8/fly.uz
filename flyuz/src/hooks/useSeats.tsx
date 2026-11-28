import { createContext, useContext, type ReactNode } from 'react';
import { useSeatStore } from '../store';
import type { SeatMap, Seat } from '../types';

interface SeatsContextType {
  seatMap: SeatMap | null;
  selectedSeats: Record<string, string>;
  passengerCount: number;
  setSeatMap: (seatMap: SeatMap) => void;
  selectSeat: (passengerId: string, seatId: string) => void;
  deselectSeat: (passengerId: string) => void;
  getSeatStatus: (seatId: string, passengerId?: string) => 'available' | 'selected' | 'occupied' | 'blocked';
  getSeat: (seatId: string) => Seat | undefined;
  setPassengerCount: (count: number) => void;
  resetSeats: () => void;
}

const SeatsContext = createContext<SeatsContextType | null>(null);

export function SeatsProvider({ children }: { children: ReactNode }) {
  const {
    seatMap,
    selectedSeats,
    passengerCount,
    setSeatMap,
    selectSeat,
    deselectSeat,
    getSeatStatus,
    getSeat,
    setPassengerCount,
    resetSeats,
  } = useSeatStore();

  const value = {
    seatMap,
    selectedSeats,
    passengerCount,
    setSeatMap,
    selectSeat,
    deselectSeat,
    getSeatStatus,
    getSeat,
    setPassengerCount,
    resetSeats,
  };

  return (
    <SeatsContext.Provider value={value}>
      {children}
    </SeatsContext.Provider>
  );
}

export function useSeats() {
  const context = useContext(SeatsContext);
  if (!context) {
    throw new Error('useSeats must be used within a SeatsProvider');
  }
  return context;
}