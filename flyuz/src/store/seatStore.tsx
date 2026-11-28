import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Seat, SeatMap, SeatStatus } from '../types';

interface SeatStore {
  seatMap: SeatMap | null;
  selectedSeats: Record<string, string>;
  passengerCount: number;
  setSeatMap: (seatMap: SeatMap) => void;
  selectSeat: (passengerId: string, seatId: string) => void;
  deselectSeat: (passengerId: string) => void;
  getSeatStatus: (seatId: string, passengerId?: string) => SeatStatus;
  getSeat: (seatId: string) => Seat | undefined;
  setPassengerCount: (count: number) => void;
  resetSeats: () => void;
}

export const useSeatStore = create<SeatStore>()(
  persist(
    (set, get) => ({
      seatMap: null,
      selectedSeats: {},
      passengerCount: 1,

      setSeatMap: (seatMap) => {
        set({ seatMap });
      },

      selectSeat: (passengerId, seatId) => {
        const { seatMap, selectedSeats } = get();
        if (!seatMap) return;

        const seat = seatMap.seats.find((s) => s.id === seatId);
        if (!seat || seat.status === 'occupied' || seat.status === 'blocked') return;

        const newSeats = { ...selectedSeats };

        Object.keys(newSeats).forEach((pId) => {
          if (newSeats[pId] === seatId) {
            delete newSeats[pId];
          }
        });

        if (newSeats[passengerId] === seatId) {
          delete newSeats[passengerId];
        } else {
          newSeats[passengerId] = seatId;
        }

        set({ selectedSeats: newSeats });
      },

      deselectSeat: (passengerId) => {
        const { selectedSeats } = get();
        const newSeats = { ...selectedSeats };
        delete newSeats[passengerId];
        set({ selectedSeats: newSeats });
      },

      getSeatStatus: (seatId, passengerId) => {
        const { seatMap, selectedSeats } = get();
        if (!seatMap) return 'available';

        const seat = seatMap.seats.find((s) => s.id === seatId);
        if (!seat) return 'available';

        if (seat.status === 'occupied' || seat.status === 'blocked') {
          return seat.status;
        }

        const selectedBy = Object.entries(selectedSeats).find(([, sId]) => sId === seatId);
        if (selectedBy) {
          return selectedBy[0] === passengerId ? 'selected' : 'occupied';
        }

        return 'available';
      },

      getSeat: (seatId) => {
        const { seatMap } = get();
        return seatMap?.seats.find((s) => s.id === seatId);
      },

      setPassengerCount: (count) => {
        set({ passengerCount: count });
      },

      resetSeats: () => {
        set({ selectedSeats: {}, seatMap: null });
      },
    }),
    {
      name: 'flyuz-seats',
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({
        selectedSeats: state.selectedSeats,
        passengerCount: state.passengerCount,
      }),
    }
  )
);