import type { Airport, Airline, Flight, CabinClass, Currency } from '../types';

export const mockAirports: Airport[] = [
  { code: 'TAS', name: 'Toshkent xalqaro aeroporti', city: 'Toshkent', country: 'O\'zbekiston', timezone: 'Asia/Tashkent' },
  { code: 'DXB', name: 'Dubai xalqaro aeroporti', city: 'Dubai', country: 'BAA', timezone: 'Asia/Dubai' },
  { code: 'IST', name: 'Istanbul aeroporti', city: 'Istanbul', country: 'Turkiya', timezone: 'Europe/Istanbul' },
  { code: 'ICN', name: 'Incheon xalqaro aeroporti', city: 'Seul', country: 'Koreya', timezone: 'Asia/Seoul' },
  { code: 'LHR', name: 'London Heathrow aeroporti', city: 'London', country: 'Velikobritaniya', timezone: 'Europe/London' },
  { code: 'CDG', name: 'Paris Charles de Gaulle aeroporti', city: 'Paris', country: 'Fransiya', timezone: 'Europe/Paris' },
  { code: 'BKK', name: 'Bangkok Suvarnabhumi aeroporti', city: 'Bangkok', country: 'Tayland', timezone: 'Asia/Bangkok' },
  { code: 'FCO', name: 'Rome Fiumicino aeroporti', city: 'Rome', country: 'Italiya', timezone: 'Europe/Rome' },
  { code: 'JFK', name: 'New York JFK aeroporti', city: 'New York', country: 'AQSH', timezone: 'America/New_York' },
  { code: 'SIN', name: 'Singapore Changi aeroporti', city: 'Singapur', country: 'Singapur', timezone: 'Asia/Singapore' },
  { code: 'KUL', name: 'Kuala Lumpur aeroporti', city: 'Kuala Lumpur', country: 'Malayziya', timezone: 'Asia/Kuala_Lumpur' },
  { code: 'HND', name: 'Tokyo Haneda aeroporti', city: 'Tokio', country: 'Yaponiya', timezone: 'Asia/Tokyo' },
];

export const mockAirlines: Airline[] = [
  { code: 'HY', name: 'Uzbekistan Airways', logo: '/logos/uzbekistan-airways.svg', country: 'O\'zbekiston' },
  { code: 'EK', name: 'Emirates', logo: '/logos/emirates.svg', country: 'BAA' },
  { code: 'TK', name: 'Turkish Airlines', logo: '/logos/turkish-airlines.svg', country: 'Turkiya' },
  { code: 'KE', name: 'Korean Air', logo: '/logos/korean-air.svg', country: 'Koreya' },
  { code: 'BA', name: 'British Airways', logo: '/logos/british-airways.svg', country: 'Velikobritaniya' },
  { code: 'AF', name: 'Air France', logo: '/logos/air-france.svg', country: 'Fransiya' },
  { code: 'TG', name: 'Thai Airways', logo: '/logos/thai-airways.svg', country: 'Tayland' },
  { code: 'AZ', name: 'ITA Airways', logo: '/logos/ita-airways.svg', country: 'Italiya' },
  { code: 'AA', name: 'American Airlines', logo: '/logos/american-airlines.svg', country: 'AQSH' },
  { code: 'SQ', name: 'Singapore Airlines', logo: '/logos/singapore-airlines.svg', country: 'Singapur' },
];

const generateFlights = (): Flight[] => {
  const flights: Flight[] = [];
  const routes = [
    { from: 'TAS', to: 'DXB', basePrice: 320, duration: 200, aircraft: 'Boeing 777-300ER' },
    { from: 'TAS', to: 'IST', basePrice: 280, duration: 290, aircraft: 'Airbus A330-300' },
    { from: 'TAS', to: 'ICN', basePrice: 580, duration: 390, aircraft: 'Boeing 787-9' },
    { from: 'TAS', to: 'LHR', basePrice: 520, duration: 420, aircraft: 'Airbus A350-900' },
    { from: 'TAS', to: 'CDG', basePrice: 490, duration: 410, aircraft: 'Boeing 777-200ER' },
    { from: 'TAS', to: 'BKK', basePrice: 450, duration: 380, aircraft: 'Airbus A330-300' },
    { from: 'TAS', to: 'FCO', basePrice: 420, duration: 370, aircraft: 'Airbus A321neo' },
    { from: 'TAS', to: 'JFK', basePrice: 890, duration: 720, aircraft: 'Boeing 777-300ER' },
    { from: 'TAS', to: 'SIN', basePrice: 620, duration: 480, aircraft: 'Airbus A350-900' },
    { from: 'TAS', to: 'KUL', basePrice: 550, duration: 450, aircraft: 'Airbus A330-300' },
    { from: 'TAS', to: 'HND', basePrice: 720, duration: 420, aircraft: 'Boeing 787-8' },
  ];

  const cabinClasses: CabinClass[] = ['economy', 'premium-economy', 'business', 'first'];
  const currencies: Currency[] = ['USD', 'EUR', 'UZS'];

  routes.forEach((route, routeIndex) => {
    mockAirlines.forEach((airline, airlineIndex) => {
      if (Math.random() > 0.3) {
        const cabinClass = cabinClasses[Math.floor(Math.random() * cabinClasses.length)];
        const currency = currencies[Math.floor(Math.random() * currencies.length)];
        const basePrice = route.basePrice * (cabinClass === 'economy' ? 1 : cabinClass === 'premium-economy' ? 1.5 : cabinClass === 'business' ? 3 : 5);
        const price = basePrice + Math.floor(Math.random() * 100) - 50;

        const departureDate = new Date();
        departureDate.setDate(departureDate.getDate() + Math.floor(Math.random() * 30) + 1);
        departureDate.setHours(Math.floor(Math.random() * 12) + 6, Math.floor(Math.random() * 4) * 15);

        const arrivalDate = new Date(departureDate);
        arrivalDate.setMinutes(arrivalDate.getMinutes() + route.duration);

        const stops = Math.random() > 0.6 ? 1 : Math.random() > 0.9 ? 2 : 0;
        let stopDetails;
        if (stops > 0) {
          const stopAirport = mockAirports[Math.floor(Math.random() * mockAirports.length)];
          const stopArrival = new Date(departureDate);
          stopArrival.setMinutes(stopArrival.getMinutes() + Math.floor(route.duration * 0.4));
          const stopDeparture = new Date(stopArrival);
          stopDeparture.setMinutes(stopDeparture.getMinutes() + 90);
          stopDetails = [{
            airport: stopAirport,
            arrival: stopArrival.toISOString(),
            departure: stopDeparture.toISOString(),
            duration: 90,
          }];
        }

        flights.push({
          id: `FL-${routeIndex}-${airlineIndex}-${Date.now()}`,
          airline,
          flightNumber: `${airline.code}${100 + routeIndex * 10 + airlineIndex}`,
          from: mockAirports.find((a) => a.code === route.from)!,
          to: mockAirports.find((a) => a.code === route.to)!,
          departure: departureDate.toISOString(),
          arrival: arrivalDate.toISOString(),
          duration: route.duration + (stops > 0 ? 120 : 0),
          aircraft: route.aircraft,
          price: Math.max(price, 50),
          currency,
          baggage: {
            carryOn: 1,
            checked: cabinClass === 'economy' ? 1 : 2,
            weight: cabinClass === 'economy' ? 23 : 32,
          },
          stops,
          stopDetails,
          cabinClass,
          refundPolicy: {
            refundable: cabinClass !== 'economy' || Math.random() > 0.5,
            fee: cabinClass === 'economy' ? 50 : 0,
            deadlineHours: 24,
            description: cabinClass === 'economy' ? 'Qaytarish uchun $50 to\'lov. Uchishdan 24 soat oldin.' : 'To\'liq qaytarish. Uchishdan 2 soat oldin.',
          },
          changePolicy: {
            changeable: true,
            fee: cabinClass === 'economy' ? 75 : 25,
            deadlineHours: 2,
            description: cabinClass === 'economy' ? 'O\'zgartirish uchun $75 to\'lov.' : 'O\'zgartirish uchun $25 to\'lov.',
          },
          meal: cabinClass === 'economy' ? (Math.random() > 0.5 ? 'standard' : 'none') : 'standard',
          status: 'scheduled',
          seatsAvailable: Math.floor(Math.random() * 50) + 10,
        });
      }
    });
  });

  return flights;
};

export const mockFlights: Flight[] = generateFlights();