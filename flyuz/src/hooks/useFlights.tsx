import { createContext, useContext, useEffect, type ReactNode } from 'react';
import { useFlightStore } from '../store';
import type { Flight, SearchParams, FlightFilters, SortOption, Airport, Airline } from '../types';
import { mockFlights, mockAirports, mockAirlines } from '../data/flights';

interface FlightsContextType {
  flights: Flight[];
  filteredFlights: Flight[];
  searchParams: SearchParams | null;
  filters: FlightFilters;
  sort: SortOption;
  loading: boolean;
  error: string | null;
  airports: Airport[];
  airlines: Airline[];
  searchFlights: (params: SearchParams) => Promise<void>;
  setFilters: (filters: Partial<FlightFilters>) => void;
  setSort: (sort: SortOption) => void;
  clearSearch: () => void;
}

const FlightsContext = createContext<FlightsContextType | null>(null);

export function FlightsProvider({ children }: { children: ReactNode }) {
  const {
    flights,
    filteredFlights,
    searchParams,
    filters,
    sort,
    loading,
    error,
    airports,
    airlines,
    setFlights,
    setSearchParams,
    setFilters,
    setSort,
    setLoading,
    setError,
    setAirports,
    setAirlines,
  } = useFlightStore();

  useEffect(() => {
    setAirports(mockAirports);
    setAirlines(mockAirlines);
  }, [setAirports, setAirlines]);

  const searchFlights = async (params: SearchParams) => {
    setLoading(true);
    setError(null);
    setSearchParams(params);

    await new Promise((resolve) => setTimeout(resolve, 800));

    let results = [...mockFlights];

    if (params.from && params.to) {
      results = results.filter(
        (f) => f.from.code === params.from && f.to.code === params.to
      );
    }

    if (params.cabinClass) {
      results = results.filter((f) => f.cabinClass === params.cabinClass);
    }

    setFlights(results);
  };

  const clearSearch = () => {
    setFlights([]);
    setSearchParams({} as SearchParams);
  };

  const value = {
    flights,
    filteredFlights,
    searchParams,
    filters,
    sort,
    loading,
    error,
    airports,
    airlines,
    searchFlights,
    setFilters,
    setSort,
    clearSearch,
  };

  return (
    <FlightsContext.Provider value={value}>
      {children}
    </FlightsContext.Provider>
  );
}

export function useFlights() {
  const context = useContext(FlightsContext);
  if (!context) {
    throw new Error('useFlights must be used within a FlightsProvider');
  }
  return context;
}