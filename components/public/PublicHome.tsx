import React, { useState } from 'react';
import { Search, MapPin, Star, ArrowRight, Filter, Bell, Compass } from 'lucide-react';
import { BottomNav } from './BottomNav';
import { TableData } from '../../types';
import { useNavigate } from 'react-router-dom';

interface PublicHomeProps {
  data: Record<string, TableData[]>;
}

export const PublicHome: React.FC<PublicHomeProps> = ({ data }) => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('All');

  const packages = data['packages'] || [];
  const regions = data['regions'] || [];
  const hotels = data['hotels'] || [];

  // Filter Categories (Regions)
  const categories = ['All', ...regions.map((r: any) => r.slug)];

  // Filter Logic
  const filteredPackages = activeCategory === 'All' 
    ? packages 
    : packages.filter((p: any) => {
        const region = regions.find((r: any) => String(r.id) === String(p.region_id));
        return region?.slug === activeCategory;
      });

  return (
    <div className="min-h-screen bg-brand-black text-white pb-24 overflow-x-hidden font-manrope">
      
      {/* 1. Mobile Header */}
      <header className="sticky top-0 z-40 bg-brand-black/80 backdrop-blur-md px-6 py-4 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-teal to-brand-gold p-[2px]">
             <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop" className="rounded-full w-full h-full object-cover border-2 border-brand-black" alt="User" />
          </div>
          <div>
            <p className="text-xs text-slate-400">Good Morning,</p>
            <h1 className="font-mont font-bold text-sm">Traveler</h1>
          </div>
        </div>
        <div className="flex gap-3">
             <button onClick={() => navigate('/admin')} className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-brand-gold border border-brand-gold/20">
                <span className="text-[10px] font-bold px-1">ADMIN</span>
             </button>
             <button className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-white relative">
                <Bell size={20} />
                <span className="absolute top-2 right-2.5 w-1.5 h-1.5 bg-brand-gold rounded-full" />
             </button>
        </div>
      </header>

      {/* 2. Search & Hero */}
      <div className="px-6 mt-6 mb-8">
        <h2 className="text-3xl font-mont font-bold leading-tight mb-4">
          Discover the <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal to-brand-gold">Unexplored World.</span>
        </h2>
        
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-500" />
          </div>
          <input 
            type="text" 
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-12 text-white placeholder:text-slate-600 focus:outline-none focus:border-brand-teal focus:bg-white/10 transition-all shadow-lg shadow-black/50"
            placeholder="Search destination, hotel..."
          />
          <div className="absolute inset-y-0 right-0 pr-2 flex items-center">
             <button className="p-2 bg-brand-teal rounded-xl text-white shadow-lg shadow-brand-teal/20">
                <Filter size={18} />
             </button>
          </div>
        </div>
      </div>

      {/* 3. Categories (Story Style) */}
      <div className="pl-6 mb-8">
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 pr-6">
          {categories.map((cat, idx) => (
            <button 
              key={idx}
              onClick={() => setActiveCategory(cat)}
              className="flex flex-col items-center gap-2 flex-shrink-0 group"
            >
              <div className={`w-16 h-16 rounded-full p-[2px] transition-all duration-300 ${activeCategory === cat ? 'bg-gradient-to-tr from-brand-teal to-brand-gold rotate-3' : 'bg-white/10 hover:bg-white/20'}`}>
                 <div className="w-full h-full rounded-full bg-brand-card overflow-hidden relative">
                    {cat === 'All' ? (
                        <div className="w-full h-full flex items-center justify-center bg-brand-surface">
                            <Compass size={24} className="text-white" />
                        </div>
                    ) : (
                        <img 
                          src={regions.find((r: any) => r.slug === cat)?.hero_bg_image || 'https://via.placeholder.com/100'} 
                          alt={cat} 
                          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" 
                        />
                    )}
                 </div>
              </div>
              <span className={`text-xs font-medium capitalize ${activeCategory === cat ? 'text-brand-teal' : 'text-slate-500'}`}>
                {cat}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 4. Trending Packages (Horizontal Scroll) */}
      <div className="mb-8">
        <div className="px-6 flex justify-between items-end mb-4">
          <h3 className="text-xl font-mont font-bold text-white">Trending Now</h3>
          <button className="text-xs text-brand-teal font-bold uppercase tracking-wider">See All</button>
        </div>
        
        <div className="flex gap-6 overflow-x-auto no-scrollbar px-6 pb-4">
          {filteredPackages.map((pkg: any) => {
              const region = regions.find((r: any) => String(r.id) === String(pkg.region_id));
              return (
                <div key={pkg.id} className="min-w-[280px] w-[280px] relative rounded-3xl overflow-hidden bg-brand-card shadow-2xl group cursor-pointer border border-white/5">
                    <div className="h-[320px] relative">
                        <img src={pkg.thumbnail} alt={pkg.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
                        
                        <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 flex items-center gap-1">
                            <Star size={12} className="text-brand-gold fill-brand-gold" />
                            <span className="text-xs font-bold text-white">4.9</span>
                        </div>

                        <div className="absolute bottom-4 left-4 right-4">
                            <div className="flex items-center gap-1 mb-1">
                                <MapPin size={12} className="text-brand-teal" />
                                <span className="text-xs text-slate-300 uppercase tracking-wider">{region?.hero_title || 'Unknown'}</span>
                            </div>
                            <h4 className="text-xl font-mont font-bold text-white mb-2 leading-tight">{pkg.title}</h4>
                            <div className="flex justify-between items-center">
                                <div>
                                    <span className="text-[10px] text-slate-400 block">Starting from</span>
                                    <span className="text-lg font-bold text-brand-gold">${pkg.price}</span>
                                </div>
                                <button className="w-10 h-10 rounded-full bg-brand-teal text-white flex items-center justify-center hover:bg-brand-gold transition-colors shadow-lg shadow-brand-teal/20">
                                    <ArrowRight size={20} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
              );
          })}
          {filteredPackages.length === 0 && (
              <div className="w-full text-center text-slate-500 py-10">No packages found for this category.</div>
          )}
        </div>
      </div>

      {/* 5. Featured Hotels (Vertical Stack) */}
      <div className="px-6 mb-8">
         <h3 className="text-xl font-mont font-bold text-white mb-4">Premium Stays</h3>
         <div className="space-y-4">
            {hotels.slice(0, 3).map((hotel: any) => (
                <div key={hotel.id} className="flex bg-white/5 border border-white/5 rounded-2xl overflow-hidden p-2 gap-3 hover:bg-white/10 transition-colors cursor-pointer">
                    <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                        <img src={hotel.images} alt={hotel.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 py-1 flex flex-col justify-center">
                        <div className="flex justify-between items-start">
                            <h4 className="font-bold text-white text-base leading-tight mb-1">{hotel.name}</h4>
                            <span className="text-xs font-bold text-brand-gold flex items-center gap-0.5"><Star size={10} fill="currentColor" /> {hotel.rating}</span>
                        </div>
                        <p className="text-xs text-slate-400 flex items-center gap-1 mb-2"><MapPin size={10} /> {hotel.city}, {hotel.location}</p>
                        <div className="mt-auto flex items-center gap-2">
                             <span className="text-brand-teal font-bold text-sm">${hotel.price}</span>
                             <span className="text-[10px] text-slate-500">/ night</span>
                        </div>
                    </div>
                </div>
            ))}
         </div>
      </div>

      {/* 6. Blog Teaser */}
      <div className="px-6">
          <div className="bg-gradient-to-r from-brand-teal to-brand-black rounded-3xl p-6 relative overflow-hidden">
              <div className="absolute right-0 bottom-0 w-32 h-32 bg-brand-gold opacity-10 blur-2xl rounded-full" />
              <h3 className="text-xl font-mont font-bold text-white relative z-10 mb-2">Travel Journal</h3>
              <p className="text-sm text-brand-surface/80 relative z-10 mb-4 max-w-[200px] font-medium">Read about the hidden gems of Kyoto in our latest blog post.</p>
              <button className="px-4 py-2 bg-white text-brand-teal text-xs font-bold rounded-lg relative z-10 hover:bg-brand-gold hover:text-brand-black transition-colors">Read Article</button>
          </div>
      </div>

      <BottomNav />
    </div>
  );
};