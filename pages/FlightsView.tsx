
import React, { useState } from 'react';
import { AdminFlightSearch } from '../components/AdminFlightSearch';
import { AdminFlightResults } from '../components/AdminFlightResults';
import { searchFlights, FlightResult } from '../services/flightService';

export const FlightsView: React.FC = () => {
    const [flights, setFlights] = useState<FlightResult[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);

    const handleSearch = async (params: any) => {
        setIsLoading(true);
        setHasSearched(true);
        try {
            const results = await searchFlights(params);
            setFlights(results);
        } catch (error) {
            console.error("Search failed", error);
            alert("Failed to fetch flights. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="p-8 max-w-7xl mx-auto">
            <div className="mb-8 animate-in fade-in slide-in-from-bottom duration-700">
                <h1 className="text-4xl font-mont font-bold text-slate-800 dark:text-white mb-2 tracking-tight transition-colors">
                    Find Flights
                </h1>
                <p className="text-slate-500 dark:text-slate-400 font-manrope transition-colors">
                    Search and book flights for your clients directly.
                </p>
            </div>

            <AdminFlightSearch onSearch={handleSearch} isLoading={isLoading} />
            <AdminFlightResults flights={flights} hasSearched={hasSearched} />
        </div>
    );
};
