import type { SeatMap, Seat, SeatType, SeatStatus, SeatFeature } from '../types';
import { SEAT_COLUMNS, SEAT_TYPE_CONFIG } from '../types/seat';

export function generateSeatMap(
  aircraft: string,
  rows: number,
  occupiedPercentage = 0.15,
  premiumPercentage = 0.05,
  extraLegroomPercentage = 0.05
): SeatMap {
  const seats: Seat[] = [];
  const totalSeats = rows * SEAT_COLUMNS.length;

  const occupiedCount = Math.floor(totalSeats * occupiedPercentage);
  const premiumCount = Math.floor(totalSeats * premiumPercentage);
  const extraLegroomCount = Math.floor(totalSeats * extraLegroomPercentage);

  const occupiedIndices = new Set<number>();
  const premiumIndices = new Set<number>();
  const extraLegroomIndices = new Set<number>();

  while (occupiedIndices.size < occupiedCount) {
    occupiedIndices.add(Math.floor(Math.random() * totalSeats));
  }

  while (premiumIndices.size < premiumCount) {
    const idx = Math.floor(Math.random() * totalSeats);
    if (!occupiedIndices.has(idx)) {
      premiumIndices.add(idx);
    }
  }

  while (extraLegroomIndices.size < extraLegroomCount) {
    const idx = Math.floor(Math.random() * totalSeats);
    if (!occupiedIndices.has(idx) && !premiumIndices.has(idx)) {
      extraLegroomIndices.add(idx);
    }
  }

  let seatIndex = 0;

  for (let row = 1; row <= rows; row++) {
    for (const column of SEAT_COLUMNS) {
      let type: SeatType = 'standard';
      let status: SeatStatus = 'available';
      let price = 0;
      const features: SeatFeature[] = [];

      if (occupiedIndices.has(seatIndex)) {
        status = 'occupied';
      } else if (premiumIndices.has(seatIndex)) {
        type = 'premium';
        price = 50;
      } else if (extraLegroomIndices.has(seatIndex)) {
        type = 'extra-legroom';
        price = 30;
      }

      if (column === 'A' || column === 'F') {
        features.push('window');
      }
      if (column === 'C' || column === 'D') {
        features.push('aisle');
      }
      if (row === 1 || row === rows) {
        features.push('bulkhead');
      }
      if (row >= 10 && row <= 15) {
        features.push('exit-row');
      }

      const isExitRow = row >= 10 && row <= 15;
      if (isExitRow && type === 'standard') {
        type = 'extra-legroom';
        price = 30;
        features.push('extra-legroom');
      }

      const config = SEAT_TYPE_CONFIG[type];
      price = config.priceMultiplier > 0 ? price : 0;

      seats.push({
        id: `${row}${column}`,
        row,
        column,
        type,
        status,
        price,
        features,
      });

      seatIndex++;
    }
  }

  seats[0].status = 'blocked';
  seats[seats.length - 1].status = 'blocked';

  return {
    aircraft,
    rows,
    columns: SEAT_COLUMNS,
    seats,
  };
}

export function generateAircraftSeatMaps(): Record<string, SeatMap> {
  return {
    'Boeing 777-300ER': generateSeatMap('Boeing 777-300ER', 30),
    'Airbus A330-300': generateSeatMap('Airbus A330-300', 28),
    'Boeing 787-9': generateSeatMap('Boeing 787-9', 28),
    'Airbus A350-900': generateSeatMap('Airbus A350-900', 30),
    'Boeing 777-200ER': generateSeatMap('Boeing 777-200ER', 28),
    'Airbus A321neo': generateSeatMap('Airbus A321neo', 22),
    'Boeing 787-8': generateSeatMap('Boeing 787-8', 26),
  };
}

export const aircraftSeatMaps = generateAircraftSeatMaps();

export function getSeatMapForAircraft(aircraft: string): SeatMap {
  return aircraftSeatMaps[aircraft] || generateSeatMap(aircraft, 30);
}

export function getSeatById(seatMap: SeatMap, seatId: string): Seat | undefined {
  return seatMap.seats.find((s) => s.id === seatId);
}

export function getSeatsByRow(seatMap: SeatMap, row: number): Seat[] {
  return seatMap.seats.filter((s) => s.row === row).sort((a, b) => SEAT_COLUMNS.indexOf(a.column) - SEAT_COLUMNS.indexOf(b.column));
}

export function getSeatsByColumn(seatMap: SeatMap, column: string): Seat[] {
  return seatMap.seats.filter((s) => s.column === column).sort((a, b) => a.row - b.row);
}

export function getAvailableSeats(seatMap: SeatMap): Seat[] {
  return seatMap.seats.filter((s) => s.status === 'available');
}

export function getOccupiedSeats(seatMap: SeatMap): Seat[] {
  return seatMap.seats.filter((s) => s.status === 'occupied');
}

export function getPremiumSeats(seatMap: SeatMap): Seat[] {
  return seatMap.seats.filter((s) => s.type === 'premium');
}

export function getExtraLegroomSeats(seatMap: SeatMap): Seat[] {
  return seatMap.seats.filter((s) => s.type === 'extra-legroom');
}