import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { StatCard } from './StatCard';
import { DollarSign, MapPin, Users, Calendar, MoreVertical, Search, Bell, Filter } from 'lucide-react';
import { Booking, BookingStatus, RevenueData } from '../types';

const revenueData: RevenueData[] = [
  { name: 'Jan', revenue: 4000, bookings: 24 },
  { name: 'Feb', revenue: 3000, bookings: 13 },
  { name: 'Mar', revenue: 2000, bookings: 98 },
  { name: 'Apr', revenue: 2780, bookings: 39 },
  { name: 'May', revenue: 1890, bookings: 48 },
  { name: 'Jun', revenue: 2390, bookings: 38 },
  { name: 'Jul', revenue: 3490, bookings: 43 },
];

const recentBookings: Booking[] = [
  {
    id: 'BK-7829',
    customerName: 'Elena Richardson',
    destination: 'Santorini, Greece',
    date: 'Oct 24, 2024',
    amount: 3450,
    status: BookingStatus.CONFIRMED,
    avatar: 'https://picsum.photos/100/100?random=1'
  },
  {
    id: 'BK-7830',
    customerName: 'Marcus Chen',
    destination: 'Kyoto, Japan',
    date: 'Oct 25, 2024',
    amount: 5200,
    status: BookingStatus.PENDING,
    avatar: 'https://picsum.photos/100/100?random=2'
  },
  {
    id: 'BK-7831',
    customerName: 'Sarah Jenkins',
    destination: 'Bali, Indonesia',
    date: 'Oct 26, 2024',
    amount: 1800,
    status: BookingStatus.COMPLETED,
    avatar: 'https://picsum.photos/100/100?random=3'
  },
  {
    id: 'BK-7832',
    customerName: 'Arthur Doyle',
    destination: 'Reykjavik, Iceland',
    date: 'Oct 27, 2024',
    amount: 4100,
    status: BookingStatus.CONFIRMED,
    avatar: 'https://picsum.photos/100/100?random=4'
  },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/90 dark:bg-brand-surface/90 backdrop-blur-xl border border-slate-200 dark:border-white/10 p-4 rounded-xl shadow-xl dark:shadow-2xl">
        <p className="text-brand-teal dark:text-brand-gold font-mont font-bold mb-1">{label}</p>
        <p className="text-slate-800 dark:text-white font-manrope text-sm">
          Revenue: <span className="text-brand-teal font-bold">${payload[0].value}</span>
        </p>
      </div>
    );
  }
  return null;
};

export const Dashboard: React.FC = () => {
  return (
    <div className="flex-1 h-full overflow-y-auto overflow-x-hidden p-4 lg:p-8 relative">

      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4 relative z-10">
        <div>
          <h2 className="text-3xl lg:text-4xl font-mont font-black text-slate-800 dark:text-white uppercase tracking-tight transition-colors">
            Dashboard
          </h2>
          <p className="text-slate-500 dark:text-slate-400 font-manrope mt-1 flex items-center gap-2 transition-colors">
            Welcome back, Admin
            <span className="font-hand text-brand-teal dark:text-brand-gold text-lg transform -rotate-3 transition-colors">let's explore</span>
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative hidden md:block group">
            <input
              type="text"
              placeholder="Search destinations..."
              className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-full py-2.5 pl-10 pr-4 text-sm text-slate-800 dark:text-white focus:outline-none focus:border-brand-teal focus:bg-slate-50 dark:focus:bg-white/10 transition-all w-64 shadow-sm dark:shadow-none"
            />
            <Search className="absolute left-3 top-2.5 text-slate-400 group-focus-within:text-brand-teal transition-colors" size={16} />
          </div>

          <button className="p-2.5 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:bg-brand-teal hover:text-white text-slate-400 transition-all relative group shadow-sm dark:shadow-none">
            <Bell size={20} />
            <span className="absolute top-2 right-2.5 w-2 h-2 bg-brand-gold rounded-full animate-pulse" />
          </button>

          <div className="w-10 h-10 rounded-full border-2 border-slate-200 dark:border-brand-gold/50 p-0.5 relative group cursor-pointer transition-colors">
            <img src="https://picsum.photos/200/200" alt="Profile" className="w-full h-full rounded-full object-cover" />
            <div className="absolute inset-0 rounded-full bg-brand-teal/20 dark:bg-brand-gold/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 relative z-10">
        <StatCard
          label="Total Revenue"
          value="$128,400"
          trend={12.5}
          icon={<DollarSign size={24} />}
          delay={100}
        />
        <StatCard
          label="Active Travelers"
          value="1,245"
          trend={8.2}
          icon={<Users size={24} />}
          delay={200}
        />
        <StatCard
          label="Total Bookings"
          value="3,890"
          trend={-2.4}
          icon={<Calendar size={24} />}
          delay={300}
        />
        <StatCard
          label="Destinations"
          value="48"
          trend={4.1}
          icon={<MapPin size={24} />}
          delay={400}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 gap-8 relative z-10">

        {/* Chart Section */}
        <div className="bg-white dark:bg-brand-card/30 backdrop-blur-xl border border-slate-200 dark:border-white/5 rounded-[2rem] p-8 shadow-xl dark:shadow-2xl relative overflow-hidden group transition-colors duration-300">
          {/* Internal Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-teal/5 blur-[80px] rounded-full pointer-events-none" />

          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-slate-800 dark:text-white font-mont font-bold text-lg transition-colors">Revenue Analytics</h3>
              <p className="text-slate-500 text-xs font-manrope">Monthly performance metrics</p>
            </div>
            <button className="flex items-center gap-2 text-xs font-bold text-brand-teal dark:text-brand-gold bg-brand-teal/10 dark:bg-brand-gold/10 px-4 py-2 rounded-full hover:bg-brand-teal/20 dark:hover:bg-brand-gold/20 transition-colors">
              <Filter size={14} />
              FILTER
            </button>
          </div>

          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#009E83" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#009E83" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#88888820" vertical={false} />
                <XAxis
                  dataKey="name"
                  stroke="#9ca3af"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fontFamily: 'Manrope' }}
                  dy={10}
                />
                <YAxis
                  stroke="#9ca3af"
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(value) => `$${value}`}
                  tick={{ fontSize: 12, fontFamily: 'Manrope' }}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#009E83', strokeWidth: 2 }} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#009E83"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorRevenue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Bookings / Quick Actions */}
        <div className="bg-white dark:bg-brand-card/30 backdrop-blur-xl border border-slate-200 dark:border-white/5 rounded-[2rem] p-8 shadow-xl dark:shadow-2xl relative overflow-hidden transition-colors duration-300">
          {/* Internal Glow */}
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-gold/5 blur-[80px] rounded-full pointer-events-none" />

          <div className="flex justify-between items-center mb-6">
            <h3 className="text-slate-800 dark:text-white font-mont font-bold text-lg transition-colors">Recent Bookings</h3>
            <button className="text-brand-teal hover:text-brand-gold text-sm font-semibold transition-colors">View All</button>
          </div>

          <div className="space-y-4">
            {recentBookings.map((booking) => (
              <div key={booking.id} className="group flex items-center p-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-white/5 transition-all cursor-pointer border border-transparent hover:border-slate-200 dark:hover:border-white/5">
                <img src={booking.avatar} alt={booking.customerName} className="w-12 h-12 rounded-xl object-cover" />
                <div className="ml-4 flex-1">
                  <h4 className="text-slate-800 dark:text-white font-manrope font-semibold text-sm group-hover:text-brand-teal dark:group-hover:text-brand-gold transition-colors">{booking.customerName}</h4>
                  <p className="text-slate-500 text-xs truncate w-32">{booking.destination}</p>
                </div>
                <div className="text-right">
                  <p className="text-slate-800 dark:text-white font-bold font-mont text-sm transition-colors">${booking.amount.toLocaleString()}</p>
                  <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full ${booking.status === BookingStatus.CONFIRMED ? 'bg-brand-teal/10 dark:bg-brand-teal/20 text-brand-teal' :
                    booking.status === BookingStatus.PENDING ? 'bg-brand-gold/10 dark:bg-brand-gold/20 text-brand-gold dark:text-brand-gold' :
                      'bg-slate-200 dark:bg-slate-700/50 text-slate-500 dark:text-slate-400'
                    }`}>
                    {booking.status}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 dark:border-white/10">
            <button className="w-full py-3 bg-brand-teal text-white rounded-xl font-bold hover:bg-brand-teal/90 hover:shadow-lg hover:shadow-brand-teal/20 transition-all font-mont uppercase tracking-wider text-xs">
              Create New Itinerary
            </button>
          </div>
        </div>
      </div>

      {/* Floating Action Button (Mobile) */}
      <button className="fixed bottom-6 right-6 lg:hidden w-14 h-14 bg-brand-gold text-brand-black rounded-full shadow-2xl flex items-center justify-center z-50">
        <MoreVertical size={24} />
      </button>
    </div>
  );
};
