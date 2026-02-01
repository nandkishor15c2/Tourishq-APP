import React, { useState, useMemo } from 'react';
import { TableSchema, TableData, ColumnDefinition } from '../types';
import { Search, Plus, Trash2, Edit2, X, LayoutGrid, List as ListIcon, CheckCircle2, Kanban } from 'lucide-react';

// --- Helper Functions ---

const renderCellSimple = (col: ColumnDefinition, value: any) => {
  if (value === null || value === undefined) return '-';
  if (col.type === 'currency') return `$${Number(value).toLocaleString()}`;
  if (col.type === 'date') return new Date(value).toLocaleDateString();
  if (Array.isArray(value)) return `${value.length} items`;
  if (typeof value === 'object') return '...';
  return String(value);
};

const renderCell = (col: ColumnDefinition, value: any, contextData?: Record<string, TableData[]>) => {
  if (value === null || value === undefined) return <span className="text-slate-600">-</span>;

  if (col.type === 'image') {
    return (
      <div className="w-10 h-10 rounded-lg overflow-hidden border border-white/10 bg-white/5">
        <img src={value} alt="cell" className="w-full h-full object-cover" />
      </div>
    );
  }

  if (col.type === 'boolean') {
      return value ? <CheckCircle2 size={16} className="text-brand-teal" /> : <span className="text-slate-600">-</span>;
  }

  if (col.type === 'color') {
      return (
          <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: value }} />
              <span className="text-xs text-slate-400">{value}</span>
          </div>
      )
  }

  if (col.type === 'relation' && col.relatedTable && contextData) {
      const tableData = contextData[col.relatedTable] || [];
      const relatedItem = tableData.find((item) => String(item.id) === String(value));
      if (relatedItem && col.displayField) {
          return <span className="text-brand-gold font-medium bg-brand-gold/10 px-2 py-0.5 rounded text-xs">{relatedItem[col.displayField]}</span>;
      }
      return <span className="text-slate-500 text-xs font-mono">ID: {value}</span>;
  }

  if (col.type === 'currency') {
      return <span className="font-mono text-brand-teal">${Number(value).toLocaleString()}</span>;
  }

  if (col.type === 'date') {
      return <span>{new Date(value).toLocaleDateString()}</span>;
  }
  
  if (col.type === 'string_list' && Array.isArray(value)) {
    return (
      <div className="flex flex-wrap gap-1 max-w-[200px]">
        {value.slice(0, 3).map((v: string, i: number) => (
           <span key={i} className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-slate-300">{v}</span>
        ))}
        {value.length > 3 && <span className="text-[10px] text-slate-500">+{value.length - 3}</span>}
      </div>
    );
  }

  if (col.type === 'nested_list' && Array.isArray(value)) {
    return <span className="text-xs text-slate-500 italic">{value.length} items</span>;
  }

  // Truncate long text
  if (String(value).length > 40) {
      return <span title={String(value)}>{String(value).substring(0, 40)}...</span>;
  }

  return <span>{String(value)}</span>;
};

interface CrudViewProps {
  schema: TableSchema;
  data: TableData[];
  contextData?: Record<string, TableData[]>; // For lookups in relations
  onNavigate: (id: number | 'new') => void;
  onDelete: (id: number) => void;
}

export const CrudView: React.FC<CrudViewProps> = ({ schema, data, contextData, onNavigate, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [draggedItem, setDraggedItem] = useState<TableData | null>(null);
  
  // Default to the schema's preferred view, or list if not specified
  const [viewMode, setViewMode] = useState<'list' | 'grid' | 'kanban'>(schema.defaultView || 'list');

  // Filter Data
  const filteredData = useMemo(() => {
    return data.filter(item => 
      Object.values(item).some(val => 
        String(val).toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [data, searchTerm]);

  // --- KANBAN HANDLERS ---
  const handleDragStart = (e: React.DragEvent, item: TableData) => {
      setDraggedItem(item);
      e.dataTransfer.effectAllowed = 'move';
      if (e.currentTarget instanceof HTMLElement) {
        e.currentTarget.style.opacity = '0.5';
      }
  };

  const handleDragEnd = (e: React.DragEvent) => {
      setDraggedItem(null);
      if (e.currentTarget instanceof HTMLElement) {
        e.currentTarget.style.opacity = '1';
      }
  };

  const handleDragOver = (e: React.DragEvent) => {
      e.preventDefault(); 
      e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, newStatus: string, statusKey: string) => {
      e.preventDefault();
      // Note: In a real app, you'd trigger an update here. 
      // For this simplified version, drag-drop updates require parent prop access 
      // or a local update which we aren't passing. 
      // Assuming 'onSave' isn't available here to keep component simple, 
      // we'll just log it. (Ideally pass onSave to CrudView too).
      console.log('Dropped item', draggedItem?.id, 'into', newStatus);
  };

  const renderKanban = () => {
      let groupCol = schema.columns.find(c => c.key === (schema.kanbanColumn || 'status'));
      if (!groupCol) {
          groupCol = schema.columns.find(c => c.type === 'select');
      }
      
      if (!groupCol || !groupCol.options) {
          return (
              <div className="flex items-center justify-center h-64 text-slate-500 bg-white/5 rounded-xl border border-dashed border-white/10">
                  <p>Kanban view requires a configured 'Select' column.</p>
              </div>
          );
      }

      return (
          <div className="flex-1 overflow-x-auto overflow-y-hidden pb-4">
              <div className="flex gap-6 h-full min-w-max px-2">
                  {groupCol.options.map(option => {
                      const itemsInCol = filteredData.filter(item => item[groupCol!.key] === option);
                      return (
                          <div 
                              key={option} 
                              className="w-80 flex flex-col bg-white/5 rounded-2xl border border-white/5 max-h-full"
                              onDragOver={handleDragOver}
                              onDrop={(e) => handleDrop(e, option, groupCol!.key)}
                          >
                              {/* Column Header */}
                              <div className="p-4 border-b border-white/5 flex justify-between items-center bg-white/5 rounded-t-2xl sticky top-0 z-10 backdrop-blur-sm">
                                  <h3 className="font-mont font-bold text-white text-sm uppercase tracking-wide flex items-center gap-2">
                                      <span className={`w-2 h-2 rounded-full ${
                                          option === 'Won' || option === 'Completed' || option === 'Closing' ? 'bg-brand-teal' :
                                          option === 'Lost' || option === 'Cancelled' ? 'bg-red-500' :
                                          'bg-brand-gold'
                                      }`} />
                                      {option}
                                  </h3>
                                  <span className="text-xs font-bold bg-black/40 px-2 py-1 rounded-full text-slate-400">
                                      {itemsInCol.length}
                                  </span>
                              </div>

                              <div className="p-3 space-y-3 overflow-y-auto custom-scrollbar flex-1">
                                  {itemsInCol.map(item => (
                                      <div
                                          key={item.id}
                                          draggable
                                          onDragStart={(e) => handleDragStart(e, item)}
                                          onDragEnd={handleDragEnd}
                                          onClick={() => onNavigate(item.id)}
                                          className="bg-[#181818] p-4 rounded-xl border border-white/5 hover:border-brand-teal/50 cursor-pointer hover:shadow-lg transition-all group"
                                      >
                                          <div className="flex justify-between items-start mb-2">
                                              <h4 className="font-bold text-white text-sm">
                                                  {item.first_name || item.name || item.title || `Item ${item.id}`} {item.last_name}
                                              </h4>
                                              <button onClick={(e) => { e.stopPropagation(); onDelete(item.id); }} className="text-slate-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">
                                                  <X size={14} />
                                              </button>
                                          </div>
                                          
                                          <div className="space-y-1">
                                              {schema.columns.slice(0, 3).map(col => {
                                                  if(col.key === 'id' || col.key === groupCol!.key || col.type === 'longtext' || col.type === 'image' || col.type === 'nested_list') return null;
                                                  const val = item[col.key];
                                                  if(!val) return null;
                                                  return (
                                                      <div key={col.key} className="flex justify-between text-xs">
                                                          <span className="text-slate-500">{col.label}:</span>
                                                          <span className="text-slate-300 font-medium truncate max-w-[120px] text-right">
                                                              {col.type === 'currency' ? `$${val}` : val}
                                                          </span>
                                                      </div>
                                                  )
                                              })}
                                          </div>

                                          <div className="mt-3 pt-3 border-t border-white/5 flex justify-between items-center">
                                               <span className="text-[10px] text-slate-600 font-mono">#{item.id}</span>
                                               <div className="p-1.5 rounded-full bg-white/5 hover:bg-brand-teal hover:text-white text-slate-500 transition-colors">
                                                   <Edit2 size={12} />
                                               </div>
                                          </div>
                                      </div>
                                  ))}
                              </div>
                          </div>
                      );
                  })}
              </div>
          </div>
      );
  };


  return (
    <div className="p-4 lg:p-8 h-full flex flex-col relative animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 z-10">
        <div>
          <h2 className="text-3xl font-mont font-black text-white uppercase tracking-tight">
            {schema.label}
          </h2>
          <p className="text-slate-400 font-manrope text-sm mt-1 max-w-lg">
            {schema.description}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
           {/* View Toggle */}
           <div className="flex bg-white/5 rounded-full p-1 border border-white/10">
              <button 
                onClick={() => setViewMode('list')}
                title="List View"
                className={`p-2 rounded-full transition-all ${viewMode === 'list' ? 'bg-brand-teal text-white shadow-lg' : 'text-slate-500 hover:text-white'}`}
              >
                <ListIcon size={16} />
              </button>
              <button 
                onClick={() => setViewMode('grid')}
                title="Grid View"
                className={`p-2 rounded-full transition-all ${viewMode === 'grid' ? 'bg-brand-teal text-white shadow-lg' : 'text-slate-500 hover:text-white'}`}
              >
                <LayoutGrid size={16} />
              </button>
              <button 
                onClick={() => setViewMode('kanban')}
                title="Kanban View"
                className={`p-2 rounded-full transition-all ${viewMode === 'kanban' ? 'bg-brand-teal text-white shadow-lg' : 'text-slate-500 hover:text-white'}`}
              >
                <Kanban size={16} />
              </button>
           </div>

          <div className="relative group flex-1 w-full sm:w-auto">
            <input 
              type="text" 
              placeholder="Search..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-full py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-brand-teal/50 focus:bg-white/10 transition-all w-full md:w-56"
            />
            <Search className="absolute left-3 top-2.5 text-slate-500 group-focus-within:text-brand-teal transition-colors" size={16} />
          </div>
          
          <button 
            onClick={() => onNavigate('new')}
            className="flex items-center gap-2 px-6 py-2.5 bg-brand-teal text-white rounded-full font-bold hover:bg-brand-teal/90 transition-all font-mont text-sm shadow-lg shadow-brand-teal/20 w-full sm:w-auto justify-center"
          >
            <Plus size={18} />
            <span className="hidden sm:inline">ADD NEW</span>
            <span className="sm:hidden">ADD</span>
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden relative z-10 flex flex-col">
        
        {filteredData.length === 0 ? (
           <div className="flex-1 flex items-center justify-center flex-col text-slate-500">
             <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
               <Search size={24} opacity={0.5} />
             </div>
             <p>No records found in {schema.label}</p>
           </div>
        ) : viewMode === 'kanban' ? (
           renderKanban()
        ) : viewMode === 'grid' ? (
          // --- GRID VIEW ---
          <div className="overflow-y-auto custom-scrollbar p-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-20">
              {filteredData.map((item, idx) => {
                const imageCol = schema.columns.find(c => c.type === 'image') || schema.columns.find(c => c.key.includes('image') || c.key.includes('photo') || c.key.includes('thumbnail'));
                const imgSrc = imageCol ? item[imageCol.key] : null;
                const titleCol = schema.columns.find(c => c.key === 'title' || c.key === 'name' || c.key === 'company_name' || c.key === 'first_name');
                const subTitleCol = schema.columns.find(c => c.key !== (titleCol?.key) && (c.type === 'text' || c.type === 'currency' || c.type === 'relation'));
                const title = titleCol ? (titleCol.key === 'first_name' ? `${item.first_name} ${item.last_name || ''}` : item[titleCol.key]) : `Item #${item.id}`;
                
                let subTitle = '';
                if (subTitleCol) {
                   if (subTitleCol.type === 'currency') subTitle = `$${item[subTitleCol.key]}`;
                   else if (subTitleCol.type === 'relation' && contextData && subTitleCol.relatedTable) {
                      const relatedItem = contextData[subTitleCol.relatedTable]?.find(r => String(r.id) === String(item[subTitleCol.key]));
                      subTitle = relatedItem && subTitleCol.displayField ? relatedItem[subTitleCol.displayField] : item[subTitleCol.key];
                   } else {
                     subTitle = item[subTitleCol.key];
                   }
                }

                return (
                  <div 
                    key={item.id || idx} 
                    className="group bg-brand-card/40 backdrop-blur-md border border-white/5 rounded-3xl overflow-hidden hover:border-brand-teal/30 hover:shadow-2xl hover:shadow-brand-black/50 transition-all duration-300 hover:-translate-y-1"
                  >
                    {/* Image Area */}
                    <div className="h-48 w-full bg-white/5 relative overflow-hidden">
                      {imgSrc ? (
                        <img src={imgSrc} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-600 bg-brand-black/50">
                          <span className="text-xs font-manrope uppercase tracking-widest">No Image</span>
                        </div>
                      )}
                      
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-card/90 via-transparent to-transparent opacity-80" />
                      
                      <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button 
                          onClick={() => onNavigate(item.id)}
                          className="p-2 bg-brand-black/80 text-white rounded-full backdrop-blur-sm hover:bg-brand-teal transition-colors"
                        >
                          <Edit2 size={14} />
                        </button>
                        <button 
                           onClick={() => item.id && onDelete(item.id)}
                           className="p-2 bg-brand-black/80 text-red-400 rounded-full backdrop-blur-sm hover:bg-red-500/20 transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>

                    <div className="p-5">
                      <h3 className="text-white font-mont font-bold text-lg leading-tight mb-1 truncate">{title}</h3>
                      <p className="text-brand-gold font-manrope text-xs font-medium uppercase tracking-wider mb-4">{subTitle}</p>
                      
                      <div className="flex flex-wrap gap-2">
                        {schema.columns.slice(0, 3).map(col => {
                          if (col.type === 'image' || col.key === titleCol?.key || col.type === 'relation' || col.type === 'nested_list' || col.type === 'string_list') return null;
                          const val = item[col.key];
                          if (!val) return null;
                          return (
                            <span key={col.key} className="text-[10px] text-slate-400 bg-white/5 px-2 py-1 rounded-md border border-white/5">
                              {col.label}: {renderCellSimple(col, val)}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          // --- LIST VIEW ---
          <div className="flex-1 overflow-hidden rounded-[2rem] border border-white/5 bg-brand-card/30 backdrop-blur-xl shadow-2xl flex flex-col">
            <div className="overflow-x-auto flex-1 custom-scrollbar">
              <table className="w-full text-left border-collapse">
                <thead className="bg-white/5 text-slate-400 font-manrope text-xs uppercase tracking-wider sticky top-0 backdrop-blur-md z-20">
                  <tr>
                    {schema.columns.map(col => (
                      <th key={col.key} className="p-4 font-semibold border-b border-white/10 whitespace-nowrap">
                        {col.label}
                      </th>
                    ))}
                    <th className="p-4 font-semibold border-b border-white/10 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-sm font-manrope text-slate-300">
                  {filteredData.map((row, idx) => (
                      <tr key={row.id || idx} className="hover:bg-white/5 transition-colors group">
                        {schema.columns.map(col => (
                          <td key={col.key} className="p-4 whitespace-nowrap">
                            {renderCell(col, row[col.key], contextData)}
                          </td>
                        ))}
                        <td className="p-4 text-right">
                          <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button 
                              onClick={() => onNavigate(row.id)}
                              className="p-2 rounded-lg bg-blue-500/10 text-blue-400 hover:bg-blue-500/20"
                            >
                              <Edit2 size={16} />
                            </button>
                            <button 
                              onClick={() => row.id && onDelete(row.id)}
                              className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
            {/* Footer */}
            <div className="p-4 border-t border-white/10 bg-white/5 flex justify-between items-center text-xs text-slate-500">
              <span>Showing {filteredData.length} records</span>
              <div className="flex gap-2">
                <button className="px-3 py-1 rounded bg-white/5 hover:bg-white/10 disabled:opacity-50" disabled>Prev</button>
                <button className="px-3 py-1 rounded bg-white/5 hover:bg-white/10 disabled:opacity-50" disabled>Next</button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-teal/5 blur-[100px] rounded-full pointer-events-none z-0" />
    </div>
  );
};