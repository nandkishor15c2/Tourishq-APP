import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Dashboard } from './Dashboard';
import { CrudView } from './CrudView';
import { GenericForm } from './GenericForm';
import { UserProfile } from './UserProfile';
import { dbSchemas } from '../utils/dbSchema';
import { TableData } from '../types';

interface AdminLayoutProps {
  dbData: Record<string, TableData[]>;
  onSave: (tableName: string, item: TableData) => void;
  onDelete: (tableName: string, id: number) => void;
  onLogout: () => void;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ dbData, onSave, onDelete, onLogout }) => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [editingId, setEditingId] = useState<number | 'new' | null>(null);

  const handleViewChange = (view: string) => {
    setCurrentView(view);
    setEditingId(null);
  };

  const handleSaveInternal = (data: TableData) => {
      onSave(currentView, data);
      setEditingId(null);
  };

  const renderMainContent = () => {
    if (currentView === 'dashboard') return <Dashboard />;
    if (currentView === 'profile') return <UserProfile />;

    const currentSchema = dbSchemas[currentView];
    
    if (currentSchema) {
      if (editingId !== null) {
        const itemToEdit = editingId === 'new' 
          ? {} 
          : dbData[currentView]?.find(d => d.id === editingId) || null;

        return (
          <GenericForm 
            schema={currentSchema}
            initialData={itemToEdit}
            contextData={dbData}
            onClose={() => setEditingId(null)}
            onSave={handleSaveInternal}
          />
        );
      }

      return (
        <CrudView 
          key={currentView}
          schema={currentSchema} 
          data={dbData[currentView] || []} 
          contextData={dbData}
          onNavigate={(id) => setEditingId(id)}
          onDelete={(id) => onDelete(currentView, id)}
        />
      );
    }

    return (
       <div className="flex items-center justify-center h-full text-slate-500">
         View not found
       </div>
    );
  };

  return (
    <div className="flex h-screen w-full relative overflow-hidden bg-brand-black selection:bg-brand-teal selection:text-white">
      {/* Background (Same as original App) */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute -left-[10%] top-[20%] w-[50vw] h-[50vw] rounded-full bg-[#001f3f] blur-[150px] opacity-40 mix-blend-screen animate-pulse" style={{ animationDuration: '10s' }} />
        <div className="absolute -right-[10%] -top-[10%] w-[60vw] h-[60vw] rounded-full bg-brand-gold blur-[180px] opacity-10 mix-blend-screen" />
        <div className="absolute left-[30%] -bottom-[20%] w-[40vw] h-[40vw] rounded-full bg-brand-teal blur-[150px] opacity-10" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="flex w-full h-full relative z-10 backdrop-blur-[2px]">
        <Sidebar 
          currentView={currentView} 
          onViewChange={handleViewChange} 
          onLogout={onLogout}
        />
        <main className="flex-1 h-full flex flex-col relative overflow-hidden">
          {renderMainContent()}
        </main>
      </div>
    </div>
  );
};