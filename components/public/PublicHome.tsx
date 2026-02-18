import React, { useState, useEffect } from 'react';
import { Compass, Bell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { HeroSection } from './HeroSection';
import { TrendingRow } from './TrendingRow';
import { HotelList } from './HotelList';
import { BottomNav } from './BottomNav';
import { TableData } from '../../types';
import { supabase } from '../../lib/supabase';

// Decoupled from App.tsx global state
export const PublicHome: React.FC = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('All');

  // Local state for optimized data fetching
  const [packages, setPackages] = useState<TableData[]>([]);
  const [regions, setRegions] = useState<TableData[]>([]);
  const [hotels, setHotels] = useState<TableData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchLandingData = async () => {
      setIsLoading(true);
      try {
        // 1. Fetch Regions (All needed for categories) - Lightweight fetch
        const { data: regionData } = await supabase.from('regions').select('*').order('id', { ascending: true });
        if (regionData) setRegions(regionData);

        // 2. Fetch Packages (Limit to top 15 for performance)
        // Ideally we filter by "is_trending" or similar
        const { data: packageData } = await supabase
          .from('packages')
          .select('*, package_itinerary_days(*), package_gallery(*)')
          .limit(15)
          .order('id', { ascending: false });
        if (packageData) setPackages(packageData);

        // 3. Fetch Hotels (Limit to top 10)
        const { data: hotelData } = await supabase
          .from('hotels')
          .select('*, hotel_gallery(*)')
          .limit(10)
          .order('id', { ascending: false });
        if (hotelData) setHotels(hotelData);

      } catch (error) {
        console.error("Error loading home data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLandingData();
  }, []);

  // Filter Categories (Regions)
  const categories = ['All', ...regions.map((r: any) => r.slug)];

  // Filter Logic
  const filteredPackages = activeCategory === 'All'
    ? packages
    : packages.filter((p: any) => {
      const region = regions.find((r: any) => String(r.id) === String(p.region_id));
      return region?.slug === activeCategory;
    });

  if (isLoading && packages.length === 0) {
    return (
      <div className="min-h-screen bg-brand-black flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-teal"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-brand-black text-slate-900 dark:text-white pb-24 overflow-x-hidden font-manrope selection:bg-brand-teal selection:text-white">

      {/* 1. Transparent Floating Header */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between pointer-events-none transition-all duration-500">
        <div className="flex items-center gap-3 pointer-events-auto bg-white/60 dark:bg-black/40 backdrop-blur-xl px-2 py-1.5 rounded-full border border-slate-200 dark:border-white/10 shadow-lg">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-teal to-brand-gold p-[2px]">
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop" className="rounded-full w-full h-full object-cover border-2 border-brand-black" alt="User" />
          </div>
          <div className="pr-2">
            <h1 className="font-mont font-bold text-xs text-slate-800 dark:text-white">Hi, Traveler</h1>
          </div>
        </div>

        <div className="flex gap-3 pointer-events-auto">
          <button onClick={() => navigate('/admin')} className="p-2.5 rounded-full bg-white/60 dark:bg-black/40 backdrop-blur-xl hover:bg-brand-teal text-slate-800 dark:text-white hover:text-white border border-slate-200 dark:border-white/10 transition-colors shadow-lg">
            <span className="text-[10px] font-bold px-1">ADMIN</span>
          </button>
          <button className="p-2.5 rounded-full bg-white/60 dark:bg-black/40 backdrop-blur-xl hover:bg-slate-100 dark:hover:bg-white/20 text-slate-800 dark:text-white relative border border-slate-200 dark:border-white/10 transition-colors shadow-lg">
            <Bell size={20} />
            <span className="absolute top-2.5 right-3 w-1.5 h-1.5 bg-brand-gold rounded-full" />
          </button>
        </div>
      </header>

      {/* 2. Hero Section */}
      <HeroSection />

      {/* 3. Categories (Floating overlapped on Hero) */}
      <div className="relative z-20 -mt-16 mb-12 animate-in fade-in slide-in-from-bottom duration-700 delay-300">
        <div className="pl-6">
          <div className="flex gap-5 overflow-x-auto no-scrollbar pb-4 pr-6">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setActiveCategory(cat)}
                className="flex flex-col items-center gap-3 flex-shrink-0 group"
              >
                <div className={`w-18 h-18 md:w-20 md:h-20 rounded-full p-[3px] transition-all duration-300 ${activeCategory === cat ? 'bg-gradient-to-tr from-brand-teal to-brand-gold scale-110 shadow-lg shadow-brand-teal/30' : 'bg-transparent border border-slate-200 dark:border-white/20 hover:border-slate-300 dark:hover:border-white/50 hover:bg-slate-100 dark:hover:bg-white/5'}`}>
                  <div className="w-full h-full rounded-full bg-brand-card overflow-hidden relative">
                    {cat === 'All' ? (
                      <div className="w-full h-full flex items-center justify-center bg-brand-surface group-hover:bg-brand-teal transition-colors">
                        <Compass size={28} className="text-white" />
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
                <span className={`text-xs font-bold tracking-wide uppercase transition-colors ${activeCategory === cat ? 'text-brand-teal' : 'text-slate-500 dark:text-slate-400 group-hover:text-brand-teal dark:group-hover:text-white'}`}>
                  {cat}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Trending Packages */}
      <TrendingRow packages={filteredPackages} regions={regions} />

      {/* 5. Featured Hotels */}
      <HotelList hotels={hotels} />

      <BottomNav />
    </div>
  );
};