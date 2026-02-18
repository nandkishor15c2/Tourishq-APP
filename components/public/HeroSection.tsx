
import React from 'react';
import { Search, Filter, Compass } from 'lucide-react';

export const HeroSection: React.FC = () => {
    return (
        <div className="relative w-full h-[85vh] overflow-hidden bg-brand-black">
            {/* Background Image / Video */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2000&auto=format&fit=crop"
                    alt="Hero Background"
                    className="w-full h-full object-cover opacity-60 animate-in fade-in zoom-in duration-[2000ms]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent dark:from-brand-black dark:via-brand-black/40" />
                <div className="absolute inset-0 bg-brand-teal/10 mix-blend-overlay" />
            </div>

            {/* Content */}
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center">
                <div className="mb-2 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-xs font-bold text-brand-gold uppercase tracking-widest animate-in slide-in-from-bottom duration-700 delay-100">
                    <Compass size={12} />
                    <span>Explore the Unseen</span>
                </div>

                <h1 className="text-4xl md:text-6xl font-mont font-black text-white leading-tight mb-6 animate-in slide-in-from-bottom duration-700 delay-200">
                    Discover the <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal to-brand-gold">Unexplored World.</span>
                </h1>

                <p className="text-slate-300 max-w-md mb-10 font-manrope text-sm md:text-base animate-in slide-in-from-bottom duration-700 delay-300">
                    Curated luxury experiences for the modern traveler. Find your perfect getaway in seconds.
                </p>

                {/* Dream Bar (Search) */}
                <div className="w-full max-w-lg relative group animate-in slide-in-from-bottom duration-700 delay-500">
                    <div className="absolute inset-0 bg-brand-teal/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="relative bg-white/90 dark:bg-white/10 backdrop-blur-xl border border-slate-200 dark:border-white/20 rounded-full p-2 flex items-center shadow-2xl">
                        <div className="pl-4">
                            <Search className="h-5 w-5 text-slate-500 dark:text-slate-400" />
                        </div>
                        <input
                            type="text"
                            className="flex-1 bg-transparent border-none text-slate-800 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:ring-0 px-4 py-2 font-manrope outline-none"
                            placeholder="Where is your dream destination?"
                        />
                        <button className="p-3 bg-brand-teal rounded-full text-white hover:bg-brand-gold transition-colors shadow-lg shadow-brand-teal/20">
                            <Filter size={18} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce flex flex-col items-center gap-2 opacity-50">
                <span className="text-[10px] uppercase tracking-widest text-white">Scroll</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
            </div>
        </div>
    );
};
