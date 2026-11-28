import { create } from 'zustand';
import type { Flight, SearchParams, FlightFilters, SortOption, Airport, Airline } from '../types';

interface FlightStore {
  flights: Flight[];
  filteredFlights: Flight[];
  searchParams: SearchParams | null;
  filters: FlightFilters;
  sort: SortOption;
  loading: boolean;
  error: string | null;
  airports: Airport[];
  airlines: Airline[];
  setFlights: (flights: Flight[]) => void;
  setSearchParams: (params: SearchParams) => void;
  setFilters: (filters: Partial<FlightFilters>) => void;
  setSort: (sort: SortOption) => void;
  applyFilters: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setAirports: (airports: Airport[]) => void;
  setAirlines: (airlines: Airline[]) => void;
}

const defaultFilters: FlightFilters = {
  stops: [],
  airlines: [],
  departureTimeRange: [0, 24],
  arrivalTimeRange: [0, 24],
  priceRange: [0, 5000],
  durationRange: [0, 30],
  baggage: false,
  cabinClass: [],
};

export const useFlightStore = create<FlightStore>((set, get) => ({
  flights: [],
  filteredFlights: [],
  searchParams: null,
  filters: defaultFilters,
  sort: 'best',
  loading: false,
  error: null,
  airports: [],
  airlines: [],

  setFlights: (flights) => {
    set({ flights, filteredFlights: flights, loading: false });
  },

  setSearchParams: (params) => {
    set({ searchParams: params, loading: true });
  },

  setFilters: (filters) => {
    set((state) => ({ filters: { ...state.filters, ...filters } }), false);
    get().applyFilters();
  },

  setSort: (sort) => {
    set({ sort }, false);
    get().applyFilters();
  },

  applyFilters: () => {
    const { flights, filters, sort } = get();
    let result = [...flights];

    if (filters.stops.length > 0) {
      result = result.filter((f) => filters.stops.includes(f.stops));
    }

    if (filters.airlines.length > 0) {
      result = result.filter((f) => filters.airlines.includes(f.airline.code));
    }

    result = result.filter((f) => {
      const depHour = new Date(f.departure).getHours();
      const arrHour = new Date(f.arrival).getHours();
      return depHour >= filters.departureTimeRange[0] && depHour <= filters.departureTimeRange[1] &&
        arrHour >= filters.arrivalTimeRange[0] && arrHour <= filters.arrivalTimeRange[1];
    });

    result = result.filter((f) => f.price >= filters.priceRange[0] && f.price <= filters.priceRange[1]);
    result = result.filter((f) => f.duration >= filters.durationRange[0] && f.duration <= filters.durationRange[1]);

    if (filters.baggage) {
      result = result.filter((f) => f.baggage.checked > 0);
    }

    if (filters.cabinClass.length > 0) {
      result = result.filter((f) => filters.cabinClass.includes(f.cabinClass));
    }

    switch (sort) {
      case 'cheapest':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'fastest':
        result.sort((a, b) => a.duration - b.duration);
        break;
      case 'departure':
        result.sort((a, b) => new Date(a.departure).getTime() - new Date(b.departure).getTime());
        break;
      case 'best':
      default:
        result.sort((a, b) => {
          const scoreA = a.price + a.duration * 10;
          const scoreB = b.price + b.duration * 10;
          return scoreA - scoreB;
        });
        break;
    }

    set({ filteredFlights: result });
  },

  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error, loading: false }),
  setAirports: (airports) => set({ airports }),
  setAirlines: (airlines) => set({ airlines }),
}));