
import React, { useState } from 'react';
import { Plane, Calendar, MapPin, Search } from 'lucide-react';

interface FlightSearchParams {
    departure_id: string;
    arrival_id: string;
    outbound_date: string;
    return_date?: string;
    currency?: string;
}

interface AdminFlightSearchProps {
    onSearch: (params: FlightSearchParams) => void;
    isLoading: boolean;
}

export const AdminFlightSearch: React.FC<AdminFlightSearchProps> = ({ onSearch, isLoading }) => {
    const [params, setParams] = useState<FlightSearchParams>({
        departure_id: 'JFK',    // Default for demo
        arrival_id: 'LHR',      // Default for demo
        outbound_date: new Date().toISOString().split('T')[0],
        return_date: '',
        currency: 'INR'
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSearch(params);
    };

    return (
        <div className="bg-white dark:bg-brand-card border border-slate-200 dark:border-white/5 rounded-2xl p-6 mb-8 shadow-sm dark:shadow-none transition-colors duration-300">
            <h2 className="text-xl font-mont font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2 transition-colors">
                <Plane className="text-brand-teal" /> Search Flights
            </h2>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
                {/* From */}
                <div className="space-y-1">
                    <label className="text-xs uppercase font-bold text-slate-500 dark:text-slate-400">From (IATA)</label>
                    <div className="relative">
                        <MapPin size={16} className="absolute left-3 top-3 text-slate-400" />
                        <input
                            type="text"
                            className="w-full bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-slate-900 dark:text-white focus:border-brand-teal outline-none font-mono uppercase transition-colors"
                            value={params.departure_id}
                            onChange={(e) => setParams({ ...params, departure_id: e.target.value.toUpperCase() })}
                            placeholder="JFK"
                            required
                        />
                    </div>
                </div>

                {/* To */}
                <div className="space-y-1">
                    <label className="text-xs uppercase font-bold text-slate-500 dark:text-slate-400">To (IATA)</label>
                    <div className="relative">
                        <MapPin size={16} className="absolute left-3 top-3 text-slate-400" />
                        <input
                            type="text"
                            className="w-full bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-slate-900 dark:text-white focus:border-brand-teal outline-none font-mono uppercase transition-colors"
                            value={params.arrival_id}
                            onChange={(e) => setParams({ ...params, arrival_id: e.target.value.toUpperCase() })}
                            placeholder="LHR"
                            required
                        />
                    </div>
                </div>

                {/* Depart */}
                <div className="space-y-1">
                    <label className="text-xs uppercase font-bold text-slate-500 dark:text-slate-400">Depart</label>
                    <div className="relative">
                        <Calendar size={16} className="absolute left-3 top-3 text-slate-400" />
                        <input
                            type="date"
                            className="w-full bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-slate-900 dark:text-white focus:border-brand-teal outline-none transition-colors"
                            value={params.outbound_date}
                            onChange={(e) => setParams({ ...params, outbound_date: e.target.value })}
                            required
                        />
                    </div>
                </div>

                {/* Return */}
                <div className="space-y-1">
                    <label className="text-xs uppercase font-bold text-slate-500 dark:text-slate-400">Return (Optional)</label>
                    <div className="relative">
                        <Calendar size={16} className="absolute left-3 top-3 text-slate-400" />
                        <input
                            type="date"
                            className="w-full bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-slate-900 dark:text-white focus:border-brand-teal outline-none transition-colors"
                            value={params.return_date || ''}
                            onChange={(e) => setParams({ ...params, return_date: e.target.value })}
                        />
                    </div>
                </div>

                {/* Button */}
                <button
                    type="submit"
                    disabled={isLoading}
                    className="bg-brand-teal hover:bg-brand-teal/80 text-white font-bold py-2.5 px-6 rounded-xl transition-colors flex items-center justify-center gap-2 h-[46px]"
                >
                    {isLoading ? (
                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                        <>
                            <Search size={18} /> Search
                        </>
                    )}
                </button>
            </form>
        </div>
    );
};
