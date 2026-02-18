
interface FlightSearchParams {
    departure_id: string; // IATA code (e.g., JFK)
    arrival_id: string;   // IATA code (e.g., LHR)
    outbound_date: string; // YYYY-MM-DD
    return_date?: string;  // YYYY-MM-DD
    currency?: string;     // USD, EUR, etc.
}

export interface FlightResult {
    id: string;
    airline_logo: string;
    airline_name: string;
    flight_number: string;
    departure_time: string;
    arrival_time: string;
    duration: number; // in minutes
    stops: number;
    price: number;
    currency: string;
    booking_token?: string; // For deep links if available
}

const MOCK_FLIGHTS: FlightResult[] = [
    {
        id: 'mock-1',
        airline_logo: 'https://gstatic.com/flights/airline_logos/70px/BA.png',
        airline_name: 'British Airways',
        flight_number: 'BA 178',
        departure_time: '18:00',
        arrival_time: '06:00',
        duration: 420,
        stops: 0,
        price: 45000,
        currency: 'INR'
    },
    {
        id: 'mock-2',
        airline_logo: 'https://gstatic.com/flights/airline_logos/70px/DL.png',
        airline_name: 'Delta Airlines',
        flight_number: 'DL 404',
        departure_time: '14:30',
        arrival_time: '17:45',
        duration: 495,
        stops: 1,
        price: 38000,
        currency: 'INR'
    },
    {
        id: 'mock-3',
        airline_logo: 'https://gstatic.com/flights/airline_logos/70px/EK.png',
        airline_name: 'Emirates',
        flight_number: 'EK 202',
        departure_time: '21:00',
        arrival_time: '12:00',
        duration: 800,
        stops: 0,
        price: 85000,
        currency: 'INR'
    }
];

export const searchFlights = async (params: FlightSearchParams): Promise<FlightResult[]> => {
    // @ts-ignore
    const apiKey = import.meta.env.VITE_SERPAPI_KEY;

    // 1. Mock Mode (If no API key)
    if (!apiKey) {
        console.warn("Using Mock Flight Data (No VITE_SERPAPI_KEY found)");
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        return MOCK_FLIGHTS;
    }

    // 2. Real API Call (SerpApi -> Google Flights)
    try {
        // Use local proxy to avoid CORS
        const url = new URL('/api/serpapi/search.json', window.location.origin);

        url.searchParams.append('engine', 'google_flights');
        url.searchParams.append('departure_id', params.departure_id);
        url.searchParams.append('arrival_id', params.arrival_id);
        url.searchParams.append('outbound_date', params.outbound_date);
        if (params.return_date) {
            url.searchParams.append('return_date', params.return_date);
            url.searchParams.append('type', '1'); // Round Trip
        } else {
            url.searchParams.append('type', '2'); // One Way
        }
        url.searchParams.append('currency', params.currency || 'INR');
        url.searchParams.append('api_key', apiKey);

        console.log("Fetching flights from:", url.toString());

        const response = await fetch(url.toString());

        if (!response.ok) {
            const errorText = await response.text();
            console.error("SerpApi API Error:", response.status, response.statusText, errorText);
            throw new Error(`SerpApi Error: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        console.log("SerpApi Response Data:", data);

        // Transform SerpApi response to our FlightResult interface
        // Google Flights engine usually returns 'best_flights' or 'other_flights'
        const rawFlights = data.best_flights || data.other_flights || [];

        if (rawFlights.length > 0) {
            return rawFlights.map((f: any, idx: number) => {
                // airlines is often an array or simple string depending on response
                const airlineParams = f.flights[0];
                return {
                    id: `real-${idx}`,
                    airline_logo: airlineParams.airline_logo,
                    airline_name: airlineParams.airline,
                    flight_number: airlineParams.flight_number,
                    departure_time: airlineParams.departure_airport.time,
                    arrival_time: airlineParams.arrival_airport.time,
                    duration: f.total_duration,
                    stops: f.flights.length - 1,
                    price: f.price,
                    currency: params.currency || 'USD'
                };
            });
        }

        console.warn("No 'best_flights' or 'other_flights' found in response.");
        return [];

        return [];

    } catch (error) {
        console.error("Flight Search Error:", error);
        // Fallback to mock on error for seamless UI testing
        return MOCK_FLIGHTS;
    }
};
