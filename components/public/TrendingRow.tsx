
import React from 'react';
import { Star, MapPin, ArrowRight } from 'lucide-react';

interface TrendingRowProps {
    packages: any[];
    regions: any[];
}

export const TrendingRow: React.FC<TrendingRowProps> = ({ packages, regions }) => {
    return (
        <div className="mb-12 animate-in fade-in slide-in-from-bottom duration-700 delay-500">
            <div className="px-6 flex justify-between items-end mb-6">
                <div>
                    <h3 className="text-2xl font-mont font-bold text-slate-800 dark:text-white tracking-tight">Trending Now</h3>
                    <p className="text-slate-500 text-sm font-manrope">Most popular packages this week</p>
                </div>
                <button className="text-xs text-brand-teal font-bold uppercase tracking-wider hover:text-brand-gold transition-colors">See All</button>
            </div>

            <div className="flex gap-6 overflow-x-auto no-scrollbar px-6 pb-8 snap-x snap-mandatory">
                {packages.map((pkg: any) => {
                    const region = regions.find((r: any) => String(r.id) === String(pkg.region_id));
                    return (
                        <div
                            key={pkg.id}
                            className="min-w-[280px] w-[280px] md:min-w-[320px] relative rounded-3xl overflow-hidden glass-card group cursor-pointer snap-center bg-white dark:bg-brand-card/30 border border-slate-200 dark:border-white/5 shadow-2xl hover:shadow-brand-teal/10 transition-all duration-500 hover:-translate-y-2"
                        >
                            <div className="h-[360px] relative">
                                <img
                                    src={pkg.thumbnail}
                                    alt={pkg.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90" />

                                <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 flex items-center gap-1 shadow-lg">
                                    <Star size={12} className="text-brand-gold fill-brand-gold" />
                                    <span className="text-xs font-bold text-white">4.9</span>
                                </div>

                                <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/90 to-transparent">
                                    <div className="flex items-center gap-1 mb-2">
                                        <MapPin size={12} className="text-brand-teal" />
                                        <span className="text-[10px] text-brand-teal uppercase tracking-widest font-bold">{region?.hero_title || 'Unknown'}</span>
                                    </div>
                                    <h4 className="text-2xl font-mont font-bold text-white mb-3 leading-tight group-hover:text-brand-teal transition-colors">{pkg.title}</h4>

                                    <div className="flex justify-between items-end border-t border-white/10 pt-3">
                                        <div>
                                            <span className="text-[10px] text-slate-400 block uppercase tracking-wider mb-0.5">Starting from</span>
                                            <span className="text-xl font-bold text-brand-gold font-mont">${pkg.price}</span>
                                        </div>
                                        <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-white flex items-center justify-center group-hover:bg-brand-teal group-hover:border-brand-teal transition-all shadow-lg">
                                            <ArrowRight size={20} className="-ml-0.5" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
                {packages.length === 0 && (
                    <div className="w-full text-center text-slate-500 py-10 italic border border-dashed border-white/10 rounded-2xl">
                        No packages found for this category.
                    </div>
                )}
            </div>
        </div>
    );
};
