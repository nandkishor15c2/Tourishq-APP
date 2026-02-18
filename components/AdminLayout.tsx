
import React from 'react';
import { Sidebar } from './Sidebar';
import { Dashboard } from './Dashboard';
import { CrudView } from './CrudView';
import { UserProfile } from './UserProfile';
import { dbSchemas } from '../utils/dbSchema';
import { useLocation } from 'react-router-dom';

interface AdminLayoutProps {
  onLogout: () => void;
  children?: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ onLogout, children }) => {
  // Use React Router for navigation state instead of internal state
  const location = useLocation();
  // Extract view from path: /admin/dashboard -> dashboard
  const currentView = location.pathname.split('/').pop() || 'dashboard';

  const renderMainContent = () => {
    // If children are provided (e.g., FlightsView passed from App), render them.
    if (children) return children;

    if (currentView === 'dashboard') return <Dashboard />;
    if (currentView === 'profile') return <UserProfile />;

    const currentSchema = dbSchemas[currentView];

    if (currentSchema) {
      return (
        <CrudView
          key={currentView}
          schema={currentSchema}
        />
      );
    }

    return null;
  };

  return (
    <div className="flex h-screen w-full relative overflow-hidden bg-slate-50 dark:bg-brand-black selection:bg-brand-teal selection:text-white">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none z-0 bg-slate-50 dark:bg-brand-black transition-colors duration-300">
        <div className="absolute -left-[10%] top-[20%] w-[50vw] h-[50vw] rounded-full bg-blue-100 dark:bg-[#001f3f] blur-[150px] opacity-60 dark:opacity-40 mix-blend-multiply dark:mix-blend-screen animate-pulse" style={{ animationDuration: '10s' }} />
        <div className="absolute -right-[10%] -top-[10%] w-[60vw] h-[60vw] rounded-full bg-amber-100 dark:bg-brand-gold blur-[180px] opacity-60 dark:opacity-10 mix-blend-multiply dark:mix-blend-screen" />
        <div className="absolute left-[30%] -bottom-[20%] w-[40vw] h-[40vw] rounded-full bg-teal-100 dark:bg-brand-teal blur-[150px] opacity-60 dark:opacity-10 mix-blend-multiply dark:mix-blend-screen" />
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.03] bg-[radial-gradient(#000_1px,transparent_1px)] dark:bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
      </div>

      <div className="flex w-full h-full relative z-10 backdrop-blur-[2px]">
        <Sidebar
          currentView={currentView}
          onViewChange={() => { }} // Sidebar links now use <Link> or navigate, removed manual state handler
          onLogout={onLogout}
        />
        <main className="flex-1 h-full flex flex-col relative overflow-hidden">
          {renderMainContent()}
        </main>
      </div>
    </div>
  );
};