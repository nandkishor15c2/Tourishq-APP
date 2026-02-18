
import React from 'react';
import { Star, MapPin, ChevronRight } from 'lucide-react';

interface HotelListProps {
    hotels: any[];
}

export const HotelList: React.FC<HotelListProps> = ({ hotels }) => {
    return (
        <div className="px-6 mb-24 animate-in fade-in slide-in-from-bottom duration-700 delay-700">
            <div className="flex justify-between items-end mb-6">
                <div>
                    <h3 className="text-2xl font-mont font-bold text-slate-800 dark:text-white tracking-tight">Premium Stays</h3>
                    <p className="text-slate-500 text-sm font-manrope">Handpicked luxury accommodations</p>
                </div>
            </div>

            <div className="space-y-4">
                {hotels.slice(0, 3).map((hotel: any) => (
                    <div
                        key={hotel.id}
                        className="flex bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 rounded-3xl overflow-hidden p-2 gap-4 hover:bg-slate-50 dark:hover:bg-white/10 transition-all cursor-pointer group hover:border-slate-300 dark:hover:border-white/10 hover:shadow-2xl hover:shadow-black/5 dark:hover:shadow-black/50"
                    >
                        <div className="w-28 h-28 rounded-2xl overflow-hidden flex-shrink-0 relative">
                            <img src={hotel.images} alt={hotel.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-sm px-1.5 py-0.5 rounded-lg flex items-center gap-0.5">
                                <Star size={8} className="text-brand-gold fill-brand-gold" />
                                <span className="text-[10px] font-bold text-white">{hotel.rating}</span>
                            </div>
                        </div>

                        <div className="flex-1 py-1 pr-2 flex flex-col justify-center min-w-0">
                            <div className="flex justify-between items-start mb-1">
                                <h4 className="font-mont font-bold text-slate-800 dark:text-white text-lg leading-tight truncate pr-2 group-hover:text-brand-teal transition-colors">{hotel.name}</h4>
                            </div>

                            <p className="text-xs text-slate-400 flex items-center gap-1 mb-3 truncate">
                                <MapPin size={12} className="text-brand-teal" />
                                {hotel.city}, {hotel.location}
                            </p>

                            <div className="mt-auto flex items-center justify-between border-t border-slate-100 dark:border-white/5 pt-2">
                                <div className="flex items-baseline gap-1">
                                    <span className="text-brand-gold font-bold text-base font-mont">${hotel.price}</span>
                                    <span className="text-[10px] text-slate-500">/ night</span>
                                </div>
                                <div className="w-6 h-6 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-400 group-hover:bg-brand-teal group-hover:text-white transition-colors">
                                    <ChevronRight size={14} />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
