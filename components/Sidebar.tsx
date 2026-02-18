import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Globe,
  Users,
  Briefcase,
  Settings,
  LogOut,
  ChevronDown,
  Building2,
  FileText,
  Map,
  Layers,
  ShieldAlert,
  UserCircle,
  Plane
} from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

interface SidebarProps {
  currentView: string;
  onViewChange: (view: string) => void;
  onLogout: () => void;
}

type MenuGroup = {
  label: string;
  items: {
    id: string;
    label: string;
    icon: any;
    restricted?: boolean;
  }[];
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange, onLogout }) => {
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});
  const navigate = useNavigate();

  const handleNavigation = (viewId: string) => {
    // If it's the Flights view (special route)
    if (viewId === 'flights') {
      navigate('/admin/flights');
      return;
    }

    // For standard CRUD views or Dashboard
    navigate(`/admin/${viewId}`);
  };

  const toggleGroup = (label: string) => {
    setCollapsedGroups(prev => ({ ...prev, [label]: !prev[label] }));
  };

  const menuGroups: MenuGroup[] = [
    {
      label: 'Dashboard',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      ]
    },
    {
      label: 'Sales',
      items: [
        { id: 'leads', label: 'Leads', icon: Users },
      ]
    },
    {
      label: 'Team',
      items: [
        { id: 'teams', label: 'Team Members', icon: Briefcase, restricted: true },
      ]
    },
    {
      label: 'Operations',
      items: [
        { id: 'regions', label: 'Regions', icon: Map },
        { id: 'packages', label: 'Packages', icon: Layers },
        { id: 'hotels', label: 'Hotels', icon: Building2 },
        { id: 'flights', label: 'Flights', icon: Plane },
        { id: 'activities', label: 'Activities', icon: Globe },
        { id: 'blogs', label: 'Blogs', icon: FileText },
      ]
    },
    {
      label: 'Settings',
      items: [
        { id: 'profile', label: 'My Profile', icon: UserCircle },
        { id: 'company_profile', label: 'Company Settings', icon: Settings },
      ]
    }
  ];

  return (
    <aside className="h-full w-20 lg:w-72 flex-shrink-0 flex flex-col py-8 px-4 relative z-20">
      {/* Background Blur for Sidebar */}
      <div className="absolute inset-0 bg-white/80 dark:bg-brand-surface/60 backdrop-blur-xl border-r border-slate-200 dark:border-white/5 rounded-r-3xl -z-10 transition-colors duration-300" />

      {/* Logo Area */}
      <div className="flex flex-col items-center lg:items-start lg:px-6 mb-8 flex-shrink-0">
        <div className="h-10 w-10 bg-gradient-to-tr from-brand-teal to-brand-gold rounded-xl flex items-center justify-center shadow-lg shadow-brand-teal/20 mb-2">
          <span className="font-mont font-black text-white text-xl">T</span>
        </div>
        <h1 className="hidden lg:block font-mont font-bold text-2xl text-slate-800 dark:text-white tracking-tighter uppercase transition-colors">
          Tourishq
        </h1>
        <p className="hidden lg:block font-hand text-brand-teal dark:text-brand-gold text-sm -mt-1 transform -rotate-2 transition-colors">
          Admin Console
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto custom-scrollbar space-y-2 pb-4">
        {menuGroups.map((group, groupIdx) => {
          const isDashboard = group.label === 'Dashboard';
          const isCollapsed = collapsedGroups[group.label];

          return (
            <div key={groupIdx}>
              {/* Category Header */}
              {!isDashboard && (
                <button
                  onClick={() => toggleGroup(group.label)}
                  className="hidden lg:flex w-full items-center justify-between px-6 mb-2 mt-4 group/header focus:outline-none"
                >
                  <h4 className="text-[10px] uppercase font-bold tracking-widest text-slate-500 font-manrope opacity-70 group-hover/header:text-slate-300 transition-colors">
                    {group.label}
                  </h4>
                  <ChevronDown
                    size={14}
                    className={`text-slate-600 transition-transform duration-300 ${isCollapsed ? '-rotate-90' : ''}`}
                  />
                </button>
              )}

              {/* Items */}
              {/* Note: Collapse classes are prefixed with 'lg:' to ensure they only apply on desktop. Mobile/Tablet will always be expanded. */}
              <div className={`space-y-1 transition-all duration-300 ease-in-out overflow-hidden ${(!isDashboard && isCollapsed) ? 'lg:max-h-0 lg:opacity-0' : ''} max-h-[500px] opacity-100`}>
                {group.items.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavigation(item.id)}
                    className={`w-full flex items-center justify-center lg:justify-start lg:px-6 py-2.5 rounded-xl transition-all duration-300 group relative overflow-hidden ${currentView === item.id
                      ? 'bg-brand-teal/10 dark:bg-white/5 text-brand-teal dark:text-white shadow-lg'
                      : 'text-slate-600 dark:text-slate-500 hover:text-brand-teal dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
                      }`}
                  >
                    {/* Active Indicator */}
                    {currentView === item.id && (
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-teal rounded-r-full" />
                    )}

                    <div className="relative">
                      <item.icon
                        size={18}
                        className={`transition-colors flex-shrink-0 ${currentView === item.id ? 'text-brand-teal' : 'group-hover:text-brand-gold'}`}
                      />
                      {item.restricted && (
                        <div className="absolute -top-1 -right-1 lg:-top-1.5 lg:-right-2">
                          <ShieldAlert size={10} className="text-brand-gold" />
                        </div>
                      )}
                    </div>

                    <span className="hidden lg:block ml-4 font-manrope font-medium tracking-wide text-sm truncate">
                      {item.label}
                    </span>

                    {/* Glow Effect on Hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-brand-teal/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="mt-auto pt-4 border-t border-white/5 space-y-2 flex-shrink-0">

        {/* User Mini Profile */}
        <button
          onClick={() => handleNavigation('profile')}
          className="w-full hidden lg:flex items-center gap-3 px-4 py-3 mb-2 rounded-2xl hover:bg-white/5 transition-colors group text-left"
        >
          <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop" className="w-9 h-9 rounded-full object-cover border border-slate-200 dark:border-white/20 group-hover:border-brand-teal dark:group-hover:border-brand-gold transition-colors" alt="User" />
          <div className="overflow-hidden">
            <p className="text-slate-800 dark:text-white font-bold text-xs truncate transition-colors">Alex Hamilton</p>
            <p className="text-slate-500 text-[10px] truncate">Admin Account</p>
          </div>
        </button>

        <ThemeToggle className="w-full mb-2" />

        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center lg:justify-start lg:px-6 py-3 text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300 transition-colors"
        >
          <LogOut size={20} />
          <span className="hidden lg:block ml-4 font-manrope text-sm">Logout</span>
        </button>
      </div>
    </aside>
  );
};