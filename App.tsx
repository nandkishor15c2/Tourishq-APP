import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AdminLayout } from './components/AdminLayout';
import { Login } from './components/Login';
import { PublicHome } from './components/public/PublicHome';
import { initialData, dbSchemas } from './utils/dbSchema';
import { TableData } from './types';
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
  
  // Database State: Lifted up to share between Admin and Public views
  const [dbData, setDbData] = useState<Record<string, TableData[]>>(initialData);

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

  // Fetch Data (Only if Configured)
  useEffect(() => {
      if (isAuthenticated && isSupabaseConfigured) {
          fetchAllTables();
      }
  }, [isAuthenticated]);

  const fetchAllTables = async () => {
      const tables = Object.keys(dbSchemas);
      const newData: Record<string, TableData[]> = { ...initialData };

      for (const table of tables) {
          const { data, error } = await supabase.from(table).select('*');
          if (!error && data) {
              newData[table] = data;
          }
      }
      setDbData(newData);
  };

  const handleSave = async (tableName: string, item: TableData) => {
    // 1. Optimistic / Mock Update
    const savedItem = { ...item };
    if (!savedItem.id) savedItem.id = Math.floor(Date.now() + Math.random() * 1000); 
    
    setDbData(prev => {
        const list = prev[tableName] || [];
        if (item.id) {
             return { ...prev, [tableName]: list.map(d => d.id === item.id ? savedItem : d) };
        } else {
             return { ...prev, [tableName]: [...list, savedItem] };
        }
    });

    // 2. Real Database Sync (If Configured)
    if (isSupabaseConfigured) {
        const { id, ...dataToSave } = item;
        let error;
        if (id) {
            const { error: e } = await supabase.from(tableName).update(dataToSave).eq('id', id);
            error = e;
        } else {
            const { error: e } = await supabase.from(tableName).insert([dataToSave]);
            error = e;
        }
        if (!error) fetchAllTables();
    }
  };

  const handleDelete = async (tableName: string, id: number) => {
    if (!window.confirm('Are you sure you want to delete this record?')) return;

    setDbData(prev => ({
        ...prev,
        [tableName]: (prev[tableName] || []).filter(item => item.id !== id)
    }));

    if (isSupabaseConfigured) {
        const { error } = await supabase.from(tableName).delete().eq('id', id);
        if (!error) fetchAllTables();
    }
  };

  const handleLogout = () => {
    if (isSupabaseConfigured) supabase.auth.signOut();
    setIsAuthenticated(false);
  };

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<PublicHome data={dbData} />} />
      <Route path="/explore" element={<PublicHome data={dbData} />} />
      <Route path="/saved" element={<div className="bg-brand-black min-h-screen text-white flex items-center justify-center">Saved Items (Coming Soon)</div>} />
      
      {/* Admin Routes */}
      <Route path="/admin/*" element={
        <AdminRoute isAuthenticated={isAuthenticated} onLogin={() => setIsAuthenticated(true)}>
           <AdminLayout 
              dbData={dbData} 
              onSave={handleSave} 
              onDelete={handleDelete} 
              onLogout={handleLogout} 
           />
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