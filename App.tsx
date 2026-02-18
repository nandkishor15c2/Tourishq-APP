import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AdminLayout } from './components/AdminLayout';
import { Login } from './components/Login';
import { PublicHome } from './components/public/PublicHome';
import { FlightsView } from './pages/FlightsView';

import { supabase, isSupabaseConfigured } from './lib/supabase';

// Wrapper to handle Admin Authentication Logic
const AdminRoute: React.FC<{
  isAuthenticated: boolean;
  onLogin: () => void;
  children: React.ReactNode
}> = ({ isAuthenticated, onLogin, children }) => {
  if (!isAuthenticated) {
    return <Login onLogin={onLogin} />;
  }
  return <>{children}</>;
};

const AppContent: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check Auth Status on Mount (Only if Configured)
  useEffect(() => {
    if (!isSupabaseConfigured) return;

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) setIsAuthenticated(true);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAuthenticated(!!session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = () => {
    if (isSupabaseConfigured) supabase.auth.signOut();
    setIsAuthenticated(false);
  };

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<PublicHome />} />
      <Route path="/explore" element={<PublicHome />} />
      <Route path="/saved" element={<div className="bg-brand-black min-h-screen text-white flex items-center justify-center">Saved Items (Coming Soon)</div>} />

      {/* Admin Routes */}
      <Route path="/admin/flights" element={
        <AdminRoute isAuthenticated={isAuthenticated} onLogin={() => setIsAuthenticated(true)}>
          <AdminLayout onLogout={handleLogout}>
            <FlightsView />
          </AdminLayout>
        </AdminRoute>
      } />

      <Route path="/admin/*" element={
        <AdminRoute isAuthenticated={isAuthenticated} onLogin={() => setIsAuthenticated(true)}>
          <Routes>
            <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="*" element={
              <AdminLayout onLogout={handleLogout} />
            } />
          </Routes>
        </AdminRoute>
      } />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;