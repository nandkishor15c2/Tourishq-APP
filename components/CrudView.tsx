import React, { useState, useMemo, useEffect } from 'react';
import { TableSchema, TableData, ColumnDefinition, ColumnSchema } from '../types';
import { Search, Plus, Trash2, Edit2, X, LayoutGrid, List as ListIcon, CheckCircle2, Kanban, MoreHorizontal, AlertCircle, CheckCircle, XCircle } from 'lucide-react';
import { useTableData } from '../hooks/useTableData';
import { useContextData } from '../hooks/useContextData';
import { Pagination } from './Pagination';
import { GenericForm } from './GenericForm';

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
    if (Array.isArray(value)) {
      return <span className="text-xs text-slate-500 italic">{value.length} items</span>;
    }
    const tableData = contextData[col.relatedTable] || [];
    const relatedItem = tableData.find((item) => String(item.id) === String(value));
    if (relatedItem && col.displayField) {
      return <span className="text-brand-gold font-medium bg-brand-gold/10 px-2 py-0.5 rounded text-xs">{relatedItem[col.displayField]}</span>;
    }
    return <span className="text-slate-500 text-xs font-mono">ID: {String(value)}</span>;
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

import { useTableMutations } from '../hooks/useTableMutations';

interface CrudViewProps {
  schema: TableSchema;
  // contextData and handlers removed, we use internal state/hooks
  // But we might want passing initial config? 
  // For now let's verify if anything passes these.
}

export const CrudView: React.FC<CrudViewProps> = ({ schema }) => {

  // Default to the schema's preferred view, or list if not specified
  const [viewMode, setViewMode] = useState<'list' | 'grid' | 'kanban'>(schema.defaultView || 'list');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<TableData | null>(null);
  const [draggedItem, setDraggedItem] = useState<TableData | null>(null);

  // Server-Side State
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 12;

  // Debounce Search
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchQuery), 500);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Use Custom Hook for Data
  const { data, count, isLoading, error: fetchError, refresh } = useTableData({
    tableName: schema.id,
    page, // Pass controlled page
    pageSize: PAGE_SIZE,
    searchQuery: debouncedSearch,
  });

  // Use Custom Hook for Context Data (Relations)
  const { contextData: effectiveContextData } = useContextData(schema);

  // Use Custom Hook for Mutations
  const { saveItem, deleteItem, isMutating, error: mutationError } = useTableMutations({ tableName: schema.id });

  // Combine errors
  const error = fetchError || mutationError;

  const handleEdit = (item: TableData) => {
    setEditingItem(item);
    setIsFormOpen(true);
  };

  const handleCreate = () => {
    setEditingItem(null);
    setIsFormOpen(true);
  };

  const handleSubmit = async (data: TableData) => {
    const success = await saveItem(data);
    if (success) {
      setIsFormOpen(false);
      refresh();
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this item?')) {
      const success = await deleteItem(id);
      if (success) refresh();
    }
  }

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

  const handleDrop = async (e: React.DragEvent, newStatus: string, statusKey: string) => {
    e.preventDefault();
    if (draggedItem) {
      const updatedItem = { ...draggedItem, [statusKey]: newStatus };
      const success = await saveItem(updatedItem);
      if (success) refresh();
    }
  };

  const renderKanban = () => {
    let groupCol = schema.columns.find(c => c.key === (schema.kanbanColumn || 'status'));
    if (!groupCol) {
      groupCol = schema.columns.find(c => c.type === 'select');
    }

    if (!groupCol || !groupCol.options) {
      return (
        <div className="flex items-center justify-center h-64 text-slate-500 bg-slate-50 dark:bg-white/5 rounded-xl border border-dashed border-slate-300 dark:border-white/10">
          <p>Kanban view requires a configured 'Select' column.</p>
        </div>
      );
    }

    return (
      <div className="flex-1 overflow-x-auto overflow-y-hidden pb-4">
        <div className="flex gap-6 h-full min-w-max px-2">
          {groupCol.options.map(option => {
            const itemsInCol = data.filter(item => item[groupCol!.key] === option);
            return (
              <div
                key={option}
                className="w-80 flex flex-col bg-slate-100 dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/5 max-h-full transition-colors"
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, option, groupCol!.key)}
              >
                {/* Column Header */}
                <div className="p-4 border-b border-slate-200 dark:border-white/5 flex justify-between items-center bg-slate-100/80 dark:bg-white/5 rounded-t-2xl sticky top-0 z-10 backdrop-blur-sm transition-colors">
                  <h3 className="font-mont font-bold text-slate-700 dark:text-white text-sm uppercase tracking-wide flex items-center gap-2 transition-colors">
                    <span className={`w-2 h-2 rounded-full ${option === 'Won' || option === 'Completed' || option === 'Closing' ? 'bg-brand-teal' :
                      option === 'Lost' || option === 'Cancelled' ? 'bg-red-500' :
                        'bg-brand-gold'
                      }`} />
                    {option}
                  </h3>
                  <span className="text-xs font-bold bg-white dark:bg-black/40 px-2 py-1 rounded-full text-slate-500 dark:text-slate-400 shadow-sm dark:shadow-none transition-colors">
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
                      onClick={() => handleEdit(item)}
                      className="bg-white dark:bg-[#181818] p-4 rounded-xl border border-slate-200 dark:border-white/5 hover:border-brand-teal dark:hover:border-brand-teal/50 cursor-pointer hover:shadow-lg transition-all group shadow-sm dark:shadow-none"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-slate-800 dark:text-white text-sm transition-colors">
                          {item.first_name || item.name || item.title || `Item ${item.id}`} {item.last_name}
                        </h4>
                        <button onClick={(e) => { e.stopPropagation(); handleDelete(item.id); }} className="text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                          <X size={14} />
                        </button>
                      </div>

                      <div className="space-y-1">
                        {schema.columns.slice(0, 3).map(col => {
                          if (col.key === 'id' || col.key === groupCol!.key || col.type === 'longtext' || col.type === 'image' || col.type === 'nested_list') return null;
                          const val = item[col.key];
                          if (!val) return null;
                          return (
                            <div key={col.key} className="flex justify-between text-xs">
                              <span className="text-slate-500 dark:text-slate-500">{col.label}:</span>
                              <span className="text-slate-700 dark:text-slate-300 font-medium truncate max-w-[120px] text-right transition-colors">
                                {col.type === 'currency' ? `$${val}` : val}
                              </span>
                            </div>
                          )
                        })}
                      </div>

                      <div className="mt-3 pt-3 border-t border-slate-100 dark:border-white/5 flex justify-between items-center transition-colors">
                        <span className="text-[10px] text-slate-400 dark:text-slate-600 font-mono">#{item.id}</span>
                        <div className="p-1.5 rounded-full bg-slate-50 dark:bg-white/5 hover:bg-brand-teal hover:text-white text-slate-400 dark:text-slate-500 transition-colors">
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



  const renderGrid = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-20">
      {data.map((item, idx) => {
        const titleCol = schema.columns.find(c => c.key === 'title' || c.key === 'name' || c.key === 'first_name');
        const displayTitle = schema.id === 'leads' ? `${item['first_name']} ${item['last_name']}` : (titleCol ? item[titleCol.key] : `Item #${item.id}`);

        const subTitleCol = schema.columns.find(c => c.key !== (titleCol?.key) && (c.type === 'text' || c.type === 'currency' || c.type === 'relation'));
        let subTitle = '';
        if (subTitleCol) {
          if (subTitleCol.type === 'currency') subTitle = `$${item[subTitleCol.key]}`;
          else if (subTitleCol.type === 'relation' && effectiveContextData && subTitleCol.relatedTable) {
            const relatedItem = effectiveContextData[subTitleCol.relatedTable]?.find(r => String(r.id) === String(item[subTitleCol.key]));
            subTitle = relatedItem && subTitleCol.displayField ? relatedItem[subTitleCol.displayField] : item[subTitleCol.key];
          } else {
            subTitle = item[subTitleCol.key];
          }
        }

        const imageCol = schema.columns.find(c => c.type === 'image');
        const imgSrc = imageCol ? item[imageCol.key] : null;

        // Count logic for relations (Regions -> Packages)
        let linkedCountLabel = '';
        if (schema.id === 'regions' && item.packages) {
          // @ts-ignore
          const count = Array.isArray(item.packages) ? item.packages.length : (item.packages.count || 0);
          linkedCountLabel = `${count} Packages`;
        }

        return (
          <div
            key={item.id || idx}
            className="group relative h-80 bg-slate-900 rounded-3xl overflow-hidden shadow-lg transition-all duration-300 transform-gpu"
            style={{ WebkitMaskImage: '-webkit-radial-gradient(white, black)' }}
          >
            {/* Full Height Image */}
            {imgSrc ? (
              <img src={imgSrc} alt={String(displayTitle)} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            ) : (
              <div className="absolute inset-0 bg-slate-800 flex items-center justify-center">
                <span className="text-slate-500 font-manrope uppercase tracking-widest text-xs">No Image</span>
              </div>
            )}

            {/* 3-Dot Menu */}
            <div className="absolute top-3 right-3 z-30">
              <div className="relative group/menu">
                <button
                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
                  className="p-2 bg-black/40 text-white rounded-full backdrop-blur-md hover:bg-brand-teal transition-colors"
                >
                  <MoreHorizontal size={18} />
                </button>

                {/* Dropdown Content */}
                <div className="absolute right-0 pt-2 w-32 hidden group-hover/menu:block hover:block z-50">
                  <div className="bg-white dark:bg-brand-black border border-slate-200 dark:border-white/10 rounded-xl shadow-xl overflow-hidden">
                    <button
                      onClick={(e) => { e.stopPropagation(); handleEdit(item); }}
                      className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5 flex items-center gap-2"
                    >
                      <Edit2 size={12} /> Edit
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); item.id && handleDelete(item.id); }}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 flex items-center gap-2"
                    >
                      <Trash2 size={12} /> Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Glass Panel with Progressive Gradient */}
            <div
              className="absolute bottom-0 w-full h-1/2 flex flex-col justify-end p-6 z-20"
              style={{
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                maskImage: 'linear-gradient(to top, black 60%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to top, black 60%, transparent 100%)'
              }}
            >
              <div className="flex justify-between items-end mb-1">
                <h3 className="text-white font-mont font-bold text-2xl leading-tight truncate flex-1">{displayTitle}</h3>
                {linkedCountLabel && (
                  <span className="text-[10px] bg-brand-gold/20 text-brand-gold font-bold px-2 py-1 rounded-full whitespace-nowrap ml-2 mb-1">
                    {linkedCountLabel}
                  </span>
                )}
              </div>
              <p className="text-brand-gold/90 font-manrope text-xs font-medium uppercase tracking-wider">{subTitle}</p>
            </div>
          </div>
        );
      })}
    </div>
  );

  const renderList = () => (
    <div className="bg-white dark:bg-brand-surface rounded-3xl border border-slate-200 dark:border-white/5 overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 dark:bg-white/5 border-b border-slate-200 dark:border-white/5">
              {schema.columns.slice(0, 6).map((col) => (
                <th key={col.key} className="p-4 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 whitespace-nowrap">
                  {col.label}
                </th>
              ))}
              <th className="p-4 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-white/5">
            {data.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group">
                {schema.columns.slice(0, 6).map((col) => (
                  <td key={col.key} className="p-4 align-middle">
                    {renderCell(col, item[col.key], effectiveContextData)}
                  </td>
                ))}
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => handleEdit(item)} className="p-2 text-slate-400 hover:text-brand-teal hover:bg-brand-teal/10 rounded-lg transition-colors">
                      <Edit2 size={16} />
                    </button>
                    <button onClick={() => handleDelete(item.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="p-4 lg:p-8 h-full flex flex-col relative animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 z-10 transition-colors">
        <div>
          <h2 className="text-3xl font-mont font-black text-slate-800 dark:text-white uppercase tracking-tight transition-colors">
            {schema.label}
            {isLoading && <span className="text-sm font-normal text-slate-400 ml-2 animate-pulse">(Loading...)</span>}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 font-manrope text-sm mt-1 max-w-lg transition-colors">
            {schema.description}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          {/* View Toggle */}
          <div className="flex bg-white dark:bg-white/5 rounded-full p-1 border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none transition-colors">
            <button
              onClick={() => setViewMode('list')}
              title="List View"
              className={`p-2 rounded-full transition-all ${viewMode === 'list' ? 'bg-brand-teal text-white shadow-lg' : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'}`}
            >
              <ListIcon size={16} />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              title="Grid View"
              className={`p-2 rounded-full transition-all ${viewMode === 'grid' ? 'bg-brand-teal text-white shadow-lg' : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'}`}
            >
              <LayoutGrid size={16} />
            </button>
            <button
              onClick={() => setViewMode('kanban')}
              title="Kanban View"
              className={`p-2 rounded-full transition-all ${viewMode === 'kanban' ? 'bg-brand-teal text-white shadow-lg' : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'}`}
            >
              <Kanban size={16} />
            </button>
          </div>

          <div className="relative group flex-1 w-full sm:w-auto">
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-full py-2.5 pl-10 pr-4 text-sm text-slate-800 dark:text-white focus:outline-none focus:border-brand-teal focus:bg-slate-50 dark:focus:bg-white/10 transition-all w-full md:w-56 shadow-sm dark:shadow-none"
            />
            <Search className="absolute left-3 top-2.5 text-slate-400 group-focus-within:text-brand-teal transition-colors" size={16} />
          </div>

          <button
            onClick={handleCreate}
            className="flex items-center gap-2 px-6 py-2.5 bg-brand-teal text-white rounded-full font-bold hover:bg-brand-teal/90 transition-all font-mont text-sm shadow-lg shadow-brand-teal/20 w-full sm:w-auto justify-center"
          >
            <Plus size={18} />
            <span className="hidden sm:inline">ADD NEW</span>
            <span className="sm:hidden">ADD</span>
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-6 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 text-red-600 dark:text-red-400 p-4 rounded-xl flex items-center gap-2">
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      {/* Content Area */}
      <div className="flex-1 overflow-hidden relative z-10 flex flex-col">
        {data.length === 0 && !isLoading ? (
          <div className="flex-1 flex items-center justify-center flex-col text-slate-500 dark:text-slate-500">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
              <Search size={24} opacity={0.5} />
            </div>
            <p>No records found in {schema.label}</p>
          </div>
        ) : viewMode === 'kanban' ? (
          renderKanban()
        ) : viewMode === 'grid' ? (
          renderGrid()
        ) : (
          renderList()
        )}
      </div>

      {/* Pagination Footer */}
      <div className="mt-8 pb-12">
        <Pagination
          page={page}
          total={count || 0}
          pageSize={PAGE_SIZE}
          onChange={(p) => setPage(p)}
        />
      </div>

      {/* Generic Form Modal */}
      {isFormOpen && (
        <GenericForm
          schema={schema}
          initialData={editingItem || {}}
          contextData={effectiveContextData}
          isOpen={isFormOpen}
          onClose={() => setIsFormOpen(false)}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
};