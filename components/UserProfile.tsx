import React, { useState } from 'react';
import { Camera, Mail, Phone, MapPin, Globe, Save, Award, Briefcase, Calendar, Hash, Building, User, Lock, Home } from 'lucide-react';

export const UserProfile: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  
  // Mock User Data matching the detailed requirements
  const [user, setUser] = useState({
    id: 1,
    employee_code: 'EMP-2021-042',
    name: 'Alexandra Hamilton',
    email: 'alex.h@tourishq.com',
    phone: '+44 20 7123 4567',
    bio: 'Passionate about crafting bespoke luxury experiences. Over 10 years of experience in the high-end tourism sector, specializing in European and Asian markets.',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300&auto=format&fit=crop',
    address: '42 Belgrave Square, London, SW1X 8QB, UK',
    joining_date: '2021-03-15',
    department: 'Luxury Sales',
    designation: 'Senior Travel Director',
    password: '••••••••••••', // Visual placeholder
    stats: {
      tripsManaged: 142,
      revenueGenerated: '$4.2M',
      clientRating: '4.9/5'
    }
  });

  const handleChange = (field: string, value: string) => {
    setUser(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="flex-1 h-full overflow-y-auto custom-scrollbar relative bg-brand-black">
      
      {/* Hero Cover */}
      <div className="h-64 w-full relative">
        <img 
          src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=2074&auto=format&fit=crop" 
          alt="Cover" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-black/20 to-brand-black" />
        
        <button className="absolute top-6 right-6 bg-brand-black/50 backdrop-blur-md text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-brand-teal transition-colors border border-white/10">
          Change Cover
        </button>
      </div>

      <div className="max-w-6xl mx-auto px-6 lg:px-12 pb-20 -mt-20 relative z-10">
        
        {/* Profile Header Card */}
        <div className="bg-brand-card/60 backdrop-blur-xl border border-white/5 rounded-3xl p-8 mb-8 shadow-2xl flex flex-col md:flex-row items-center md:items-end gap-8">
          
          {/* Avatar / Photo */}
          <div className="relative group">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full p-1 bg-gradient-to-tr from-brand-teal to-brand-gold shadow-2xl">
              <img 
                src={user.photo} 
                alt="Profile" 
                className="w-full h-full rounded-full object-cover border-4 border-brand-black"
              />
            </div>
            {/* Photo Upload Simulation */}
            <button className="absolute bottom-2 right-2 p-2 bg-brand-teal text-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all hover:scale-110">
              <Camera size={16} />
            </button>
          </div>

          {/* Name & Designation */}
          <div className="flex-1 text-center md:text-left mb-2">
            {isEditing ? (
              <input 
                type="text" 
                value={user.name} 
                onChange={(e) => handleChange('name', e.target.value)}
                className="text-3xl md:text-4xl font-mont font-black text-white bg-transparent border-b border-white/20 focus:border-brand-teal outline-none w-full md:w-auto text-center md:text-left mb-2"
              />
            ) : (
              <h1 className="text-3xl md:text-4xl font-mont font-black text-white">{user.name}</h1>
            )}
            
            <p className="text-brand-gold font-manrope font-medium text-lg flex items-center justify-center md:justify-start gap-2 mt-1">
              <Briefcase size={16} /> {user.designation}
            </p>
            
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-4 text-slate-400 text-sm font-manrope">
              <span className="flex items-center gap-1"><MapPin size={14} /> {user.address.split(',')[1]?.trim() || 'London'}</span>
              <span className="flex items-center gap-1"><Calendar size={14} /> Joined {new Date(user.joining_date).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
             <button 
                onClick={() => setIsEditing(!isEditing)}
                className={`px-6 py-3 rounded-xl font-bold text-sm uppercase tracking-wide transition-all ${
                  isEditing 
                    ? 'bg-brand-gold text-brand-black hover:bg-white' 
                    : 'bg-white/5 border border-white/10 text-white hover:bg-white/10'
                }`}
             >
               {isEditing ? 'Cancel Edit' : 'Edit Profile'}
             </button>
             {isEditing && (
               <button 
                onClick={() => setIsEditing(false)}
                className="px-6 py-3 bg-brand-teal text-white rounded-xl font-bold text-sm uppercase tracking-wide hover:shadow-lg hover:shadow-brand-teal/20 transition-all flex items-center gap-2"
               >
                 <Save size={16} /> Save
               </button>
             )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Stats & Employment Info */}
          <div className="space-y-6">
            
            {/* Stats */}
            <div className="bg-brand-card/40 border border-white/5 rounded-3xl p-6">
              <h3 className="text-white font-mont font-bold mb-6">Performance Stats</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-brand-teal/10 rounded-xl text-brand-teal">
                    <Globe size={20} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{user.stats.tripsManaged}</p>
                    <p className="text-xs text-slate-500 uppercase tracking-wider">Trips Managed</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-brand-gold/10 rounded-xl text-brand-gold">
                    <Award size={20} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{user.stats.revenueGenerated}</p>
                    <p className="text-xs text-slate-500 uppercase tracking-wider">Revenue Generated</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Employment Details (HR Edit Only) */}
            <div className="bg-brand-card/40 border border-white/5 rounded-3xl p-6">
              <h3 className="text-white font-mont font-bold mb-6 flex items-center justify-between">
                Employment
                {isEditing && <span className="text-[10px] bg-white/10 px-2 py-1 rounded text-slate-400">Locked</span>}
              </h3>
              <div className="space-y-4">
                <div className="group">
                  <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Employee Code</label>
                  <div className="flex items-center gap-3 text-slate-300">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-slate-500">
                      <Hash size={14} />
                    </div>
                    <span className="font-mono text-brand-teal">{user.employee_code}</span>
                  </div>
                </div>

                <div className="group">
                  <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Department</label>
                  <div className="flex items-center gap-3 text-slate-300">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-slate-500">
                      <Building size={14} />
                    </div>
                    <span>{user.department}</span>
                  </div>
                </div>

                <div className="group">
                  <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Designation</label>
                  <div className="flex items-center gap-3 text-slate-300">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-slate-500">
                      <Briefcase size={14} />
                    </div>
                    <span>{user.designation}</span>
                  </div>
                </div>

                 <div className="group">
                  <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Joining Date</label>
                  <div className="flex items-center gap-3 text-slate-300">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-slate-500">
                      <Calendar size={14} />
                    </div>
                    <span>{user.joining_date}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Bio, Contact, Settings */}
          <div className="lg:col-span-2 space-y-6">
             
             {/* Main Info */}
             <div className="bg-brand-card/40 border border-white/5 rounded-3xl p-8">
                
                {/* About Me */}
                <div className="mb-8">
                  <h3 className="text-white font-mont font-bold mb-4">About Me</h3>
                   {isEditing ? (
                      <textarea 
                        value={user.bio}
                        onChange={(e) => handleChange('bio', e.target.value)}
                        rows={5}
                        className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white text-sm leading-relaxed focus:border-brand-teal outline-none resize-none"
                      />
                    ) : (
                      <p className="text-slate-400 font-manrope leading-relaxed">
                        {user.bio}
                      </p>
                    )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Email */}
                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase block mb-2">Email Address</label>
                     {isEditing ? (
                      <div className="relative">
                        <Mail size={16} className="absolute left-3 top-3 text-slate-500" />
                        <input type="email" value={user.email} onChange={(e) => handleChange('email', e.target.value)} className="bg-black/20 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 w-full text-sm text-white focus:border-brand-teal outline-none" />
                      </div>
                    ) : (
                       <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/5">
                          <Mail size={16} className="text-brand-teal" />
                          <span className="text-slate-300 text-sm">{user.email}</span>
                       </div>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase block mb-2">Phone</label>
                     {isEditing ? (
                      <div className="relative">
                        <Phone size={16} className="absolute left-3 top-3 text-slate-500" />
                        <input type="text" value={user.phone} onChange={(e) => handleChange('phone', e.target.value)} className="bg-black/20 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 w-full text-sm text-white focus:border-brand-teal outline-none" />
                      </div>
                    ) : (
                       <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/5">
                          <Phone size={16} className="text-brand-teal" />
                          <span className="text-slate-300 text-sm">{user.phone}</span>
                       </div>
                    )}
                  </div>

                  {/* Address */}
                  <div className="md:col-span-2">
                    <label className="text-xs font-bold text-slate-500 uppercase block mb-2">Address</label>
                     {isEditing ? (
                      <div className="relative">
                        <Home size={16} className="absolute left-3 top-3 text-slate-500" />
                        <input type="text" value={user.address} onChange={(e) => handleChange('address', e.target.value)} className="bg-black/20 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 w-full text-sm text-white focus:border-brand-teal outline-none" />
                      </div>
                    ) : (
                       <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/5">
                          <Home size={16} className="text-brand-teal" />
                          <span className="text-slate-300 text-sm">{user.address}</span>
                       </div>
                    )}
                  </div>

                  {/* Password (Read Only / Placeholder) */}
                  <div className="md:col-span-2">
                    <label className="text-xs font-bold text-slate-500 uppercase block mb-2">Password</label>
                     <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/5 justify-between">
                        <div className="flex items-center gap-3">
                          <Lock size={16} className="text-brand-teal" />
                          <span className="text-slate-300 text-sm tracking-widest">{user.password}</span>
                        </div>
                        <button className="text-xs text-brand-gold hover:underline">Change</button>
                     </div>
                  </div>
                </div>
             </div>

          </div>

        </div>
      </div>
    </div>
  );
};