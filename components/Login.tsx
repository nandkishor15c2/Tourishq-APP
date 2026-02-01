import React, { useState } from 'react';
import { Lock, Mail, ArrowRight, Plane, AlertCircle } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

interface LoginProps {
  onLogin: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // MOCK MODE: Bypass authentication
    if (!isSupabaseConfigured) {
        setTimeout(() => {
            onLogin();
        }, 800);
        return;
    }

    // REAL MODE: Supabase Auth
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });

    if (error) {
        setError(error.message);
        setLoading(false);
    } else {
        onLogin();
    }
  };

  return (
    <div className="h-screen w-full flex relative overflow-hidden bg-brand-black">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop" 
          alt="Luxury Travel" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/90 to-brand-black/40" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-brand-teal/10 blur-[150px] rounded-full mix-blend-screen pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-brand-gold/5 blur-[120px] rounded-full mix-blend-screen pointer-events-none" />

      {/* Login Container */}
      <div className="relative z-10 w-full flex flex-col lg:flex-row">
        
        {/* Left Panel: Form */}
        <div className="w-full lg:w-1/2 h-full flex items-center justify-center p-8 lg:p-20">
          <div className="w-full max-w-md animate-in slide-in-from-left-10 fade-in duration-700">
            
            {/* Logo */}
            <div className="flex items-center gap-3 mb-12">
              <div className="h-12 w-12 bg-gradient-to-tr from-brand-teal to-brand-gold rounded-2xl flex items-center justify-center shadow-lg shadow-brand-teal/20">
                <span className="font-mont font-black text-white text-2xl">T</span>
              </div>
              <div>
                <h1 className="font-mont font-bold text-3xl text-white tracking-tight">TOURISHQ</h1>
                <p className="font-hand text-brand-gold text-lg -mt-2">Admin Console</p>
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-3xl font-mont font-bold text-white mb-2">Welcome Back</h2>
              <p className="text-slate-400 font-manrope">Enter your credentials to access the dashboard.</p>
              {!isSupabaseConfigured && (
                  <div className="mt-4 p-3 bg-brand-teal/10 border border-brand-teal/20 rounded-lg flex items-start gap-3">
                      <AlertCircle size={18} className="text-brand-teal flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-brand-teal font-manrope">
                          <strong>Mock Mode Active:</strong> Supabase credentials not found. You can login with any email/password to test the UI with dummy data.
                      </p>
                  </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg">
                    {error}
                </div>
              )}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Email Address</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-slate-500 group-focus-within:text-brand-teal transition-colors" />
                  </div>
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder:text-slate-600 focus:outline-none focus:border-brand-teal focus:bg-white/10 transition-all font-manrope"
                    placeholder="name@company.com"
                    required={isSupabaseConfigured}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Password</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-slate-500 group-focus-within:text-brand-teal transition-colors" />
                  </div>
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder:text-slate-600 focus:outline-none focus:border-brand-teal focus:bg-white/10 transition-all font-manrope"
                    placeholder="••••••••"
                    required={isSupabaseConfigured}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer text-slate-400 hover:text-white transition-colors">
                  <input type="checkbox" className="rounded border-white/20 bg-white/5 text-brand-teal focus:ring-brand-teal" />
                  <span>Remember me</span>
                </label>
                <button type="button" className="text-brand-teal hover:text-brand-gold transition-colors font-medium">Forgot Password?</button>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-gradient-to-r from-brand-teal to-brand-teal/80 text-white rounded-xl py-4 font-bold text-sm uppercase tracking-widest hover:shadow-lg hover:shadow-brand-teal/20 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2 group"
              >
                {loading ? (
                  <span className="animate-pulse">Authenticating...</span>
                ) : (
                  <>
                    Sign In <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-slate-500 text-sm">Don't have an account? <span className="text-white font-bold cursor-pointer hover:underline">Contact Support</span></p>
            </div>
          </div>
        </div>

        {/* Right Panel: Showcase (Hidden on Mobile) */}
        <div className="hidden lg:flex w-1/2 h-full flex-col justify-end p-20 relative">
           <div className="relative z-10 max-w-lg animate-in slide-in-from-right-10 fade-in duration-1000 delay-200">
             <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center mb-6 border border-white/20 text-brand-gold">
               <Plane size={32} />
             </div>
             <h2 className="text-5xl font-mont font-bold text-white leading-tight mb-6">
               Curate World-Class <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal to-brand-gold">Experiences.</span>
             </h2>
             <p className="text-lg text-slate-300 font-manrope leading-relaxed">
               Manage your premium travel inventory, track high-value leads, and orchestrate unforgettable journeys from one centralized command center.
             </p>
             
             <div className="mt-12 flex gap-4">
               <div className="bg-brand-black/50 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex-1">
                 <p className="text-2xl font-bold text-white mb-1">2.4k+</p>
                 <p className="text-xs text-slate-400 uppercase tracking-wider">Active Travelers</p>
               </div>
               <div className="bg-brand-black/50 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex-1">
                 <p className="text-2xl font-bold text-brand-gold mb-1">$12M</p>
                 <p className="text-xs text-slate-400 uppercase tracking-wider">Annual Revenue</p>
               </div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};