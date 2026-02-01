import React from 'react';
import { Home, Search, Heart, User, Compass } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Compass, label: 'Explore', path: '/explore' },
    { icon: Heart, label: 'Saved', path: '/saved' },
    { icon: User, label: 'Profile', path: '/profile' }, // In a real app, this would be public profile/login
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-brand-black/80 backdrop-blur-xl border-t border-white/10 px-6 py-4 z-50 lg:hidden">
      <div className="flex justify-between items-center max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className="flex flex-col items-center gap-1 group"
            >
              <div className={`p-1.5 rounded-full transition-all duration-300 ${isActive ? 'bg-brand-teal text-white shadow-[0_0_15px_rgba(0,158,131,0.5)]' : 'text-slate-500 group-hover:text-white'}`}>
                <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className={`text-[10px] font-medium transition-colors ${isActive ? 'text-white' : 'text-slate-600'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};