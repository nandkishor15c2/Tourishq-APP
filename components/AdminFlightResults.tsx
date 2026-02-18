
import React from 'react';
import { FlightResult } from '../services/flightService';
import { Clock, AlertCircle } from 'lucide-react';

interface AdminFlightResultsProps {
    flights: FlightResult[];
    hasSearched: boolean;
}

export const AdminFlightResults: React.FC<AdminFlightResultsProps> = ({ flights, hasSearched }) => {
    if (!hasSearched) {
        return (
            <div className="text-center py-20 text-slate-500">
                <PlaneIcon className="w-16 h-16 mx-auto mb-4 opacity-20" />
                <p>Enter flight details above to search.</p>
            </div>
        );
    }

    if (flights.length === 0) {
        return (
            <div className="text-center py-20 text-slate-500 bg-brand-card/30 rounded-2xl border border-white/5">
                <AlertCircle className="w-12 h-12 mx-auto mb-3 text-slate-600" />
                <p>No flights found for this route.</p>
            </div>
        );
    }

    return (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom duration-500">
            {flights.map((flight) => (
                <div key={flight.id} className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 rounded-2xl p-6 hover:shadow-md dark:hover:bg-white/10 transition-all flex flex-col md:flex-row items-center justify-between gap-6 group">

                    {/* Airline Info */}
                    <div className="flex items-center gap-4 min-w-[200px]">
                        <div className="w-12 h-12 rounded-full bg-white p-2 flex items-center justify-center border border-slate-100 shadow-sm">
                            <img src={flight.airline_logo} alt={flight.airline_name} className="w-full h-full object-contain" />
                        </div>
                        <div>
                            <h4 className="font-bold text-slate-800 dark:text-white text-lg transition-colors">{flight.airline_name}</h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400 font-mono transition-colors">{flight.flight_number}</p>
                        </div>
                    </div>

                    {/* Flight Times */}
                    <div className="flex items-center gap-8 flex-1 justify-center">
                        <div className="text-right">
                            <p className="text-2xl font-mont font-bold text-slate-800 dark:text-white transition-colors">{flight.departure_time}</p>
                            <p className="text-xs text-slate-500">Depart</p>
                        </div>

                        <div className="flex flex-col items-center px-4 relative">
                            <p className="text-[10px] text-slate-400 mb-1 flex items-center gap-1">
                                <Clock size={10} /> {Math.floor(flight.duration / 60)}h {flight.duration % 60}m
                            </p>
                            <div className="w-24 h-[2px] bg-slate-200 dark:bg-white/20 relative transition-colors">
                                <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 flex justify-between">
                                    <div className="w-1.5 h-1.5 rounded-full bg-brand-teal" />
                                    <div className="w-1.5 h-1.5 rounded-full bg-brand-teal" />
                                </div>
                            </div>
                            <p className="text-[10px] text-brand-teal mt-1 font-bold">
                                {flight.stops === 0 ? 'Direct' : `${flight.stops} Stop${flight.stops > 1 ? 's' : ''}`}
                            </p>
                        </div>

                        <div className="text-left">
                            <p className="text-2xl font-mont font-bold text-slate-800 dark:text-white transition-colors">{flight.arrival_time}</p>
                            <p className="text-xs text-slate-500">Arrive</p>
                        </div>
                    </div>

                    {/* Price & Action */}
                    <div className="flex items-center gap-6 min-w-[150px] justify-end">
                        <div className="text-right">
                            <p className="text-2xl font-mont font-bold text-brand-teal dark:text-brand-gold transition-colors">
                                {flight.currency === 'INR' ? '₹' : flight.currency === 'EUR' ? '€' : '$'}
                                {flight.price.toLocaleString()}
                            </p>
                            <p className="text-xs text-slate-500">{flight.currency}</p>
                        </div>
                        <button className="bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-white hover:bg-brand-teal hover:text-white dark:hover:border-brand-teal border border-slate-200 dark:border-white/20 px-6 py-2.5 rounded-xl font-bold transition-all">
                            Select
                        </button>
                    </div>

                </div>
            ))}
        </div>
    );
};

// Simple Icon for Empty State
const PlaneIcon = ({ className }: { className?: string }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M2 12h20" />
        <path d="M20 12l-4-6m4 6l-4 6m-5-6h-2" />
        {/* Simplified conceptual plane/flight path icon */}
    </svg>
);
