import React, { useState, useEffect } from 'react';
import { TableSchema, TableData, ColumnDefinition } from '../types';
import { X, Save, ChevronRight, ChevronLeft, Plus, Trash2, Image as ImageIcon, Sparkles, Check, ChevronDown, ArrowLeft, Calendar, MapPin, Clock, DollarSign, Star } from 'lucide-react';
import { ImageUpload } from './ImageUpload';

// --- Helper: Rich Select Option ---
const RichSelectOption: React.FC<{
    item: any;
    type: 'hotel' | 'activity';
    isSelected: boolean;
    onClick: () => void
}> = ({ item, type, isSelected, onClick }) => (
    <div
        onClick={onClick}
        className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all hover:bg-white/5 ${isSelected
            ? 'bg-brand-teal/10 border-brand-teal ring-1 ring-brand-teal'
            : 'bg-black/20 border-white/5'
            }`}
    >
        <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-white/5">
            <img src={item.thumbnail || item.images || item.photo_url} alt={item.title || item.name} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 min-w-0">
            <div className="flex justify-between items-start">
                <h4 className="font-bold text-white text-sm truncate">{item.title || item.name}</h4>
                {item.price && <span className="text-brand-teal font-mono text-xs">${item.price}</span>}
            </div>
            <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-1">
                {type === 'hotel' && item.location && <span className="flex items-center gap-0.5"><MapPin size={10} /> {item.location}</span>}
                {type === 'activity' && item.duration && <span className="flex items-center gap-0.5"><Clock size={10} /> {item.duration}</span>}
                {item.rating && <span className="flex items-center gap-0.5 text-brand-gold"><Star size={10} fill="currentColor" /> {item.rating}</span>}
            </div>
            {item.description && <p className="text-[10px] text-slate-500 mt-1 line-clamp-1">{item.description}</p>}
        </div>
        {isSelected && <div className="text-brand-teal"><Check size={16} /></div>}
    </div>
);

// --- Extracted Component for String Lists ---
const StringListInput: React.FC<{
    label: string;
    value: string[];
    onChange: (val: string[]) => void;
    suggestions?: string[]; // New prop for ENUM-like behavior
}> = ({ label, value = [], onChange, suggestions = [] }) => {
    const [inputValue, setInputValue] = useState('');

    const addTag = (tag: string) => {
        const trimmed = tag.trim();
        if (!trimmed) return;
        if (!value.includes(trimmed)) {
            onChange([...value, trimmed]);
        }
        setInputValue('');
    };

    const removeTag = (idx: number) => {
        const newValues = [...value];
        newValues.splice(idx, 1);
        onChange(newValues);
    };

    // Filter suggestions that are not yet selected
    const availableSuggestions = suggestions.filter(s => !value.includes(s));

    return (
        <div className="space-y-2">
            <label className="text-xs uppercase font-bold text-slate-500">{label}</label>

            {/* Selected Tags */}
            <div className="flex flex-wrap gap-2 mb-2">
                {value.map((tag, idx) => (
                    <span key={idx} className="flex items-center gap-1 bg-brand-teal/20 text-brand-teal border border-brand-teal/30 px-2 py-1 rounded text-xs font-medium animate-in fade-in zoom-in duration-200">
                        {tag}
                        <button onClick={() => removeTag(idx)} className="hover:text-white"><X size={12} /></button>
                    </span>
                ))}
            </div>

            {/* Input Area */}
            <div className="flex gap-2">
                <div className="relative flex-1">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag(inputValue))}
                        className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-brand-teal outline-none placeholder:text-slate-600"
                        placeholder={`Add ${label}...`}
                        list={`suggestions-${label.replace(/\s/g, '-')}`}
                    />
                    {/* Datalist for typing autocomplete */}
                    {availableSuggestions.length > 0 && (
                        <datalist id={`suggestions-${label.replace(/\s/g, '-')}`}>
                            {availableSuggestions.map(s => <option key={s} value={s} />)}
                        </datalist>
                    )}
                </div>
                <button
                    type="button"
                    onClick={() => addTag(inputValue)}
                    className="bg-white/10 hover:bg-white/20 px-4 rounded-xl text-white transition-colors"
                >
                    <Plus size={18} />
                </button>
            </div>

            {/* Quick Select Chips (Visible Suggestions) */}
            {availableSuggestions.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                    <span className="text-[10px] text-slate-500 py-1">Suggestions:</span>
                    {availableSuggestions.slice(0, 10).map((s) => (
                        <button
                            key={s}
                            type="button"
                            onClick={() => addTag(s)}
                            className="bg-white/5 hover:bg-white/10 border border-white/5 px-2 py-1 rounded-lg text-xs text-slate-400 hover:text-white transition-all hover:border-white/20"
                        >
                            + {s}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

interface GenericFormProps {
    schema: TableSchema;
    initialData: TableData | null;
    contextData?: Record<string, TableData[]>;
    onClose: () => void;
    onSave: (data: TableData) => void;
}

export const GenericForm: React.FC<GenericFormProps> = ({ schema, initialData, contextData, onClose, onSave }) => {
    const [formData, setFormData] = useState<TableData>(initialData || {});
    const [currentStep, setCurrentStep] = useState(0);

    // Default to a single step if no wizard config exists
    const steps = schema.wizardConfig || [{ title: 'Details', fields: schema.columns.map(c => c.key) }];
    const currentStepConfig = steps[currentStep];

    if (!currentStepConfig) return null;

    // --- PACKAGE LOGIC HOOKS ---
    useEffect(() => {
        if (schema.id === 'packages') {
            const itinerary = formData.package_itinerary_days || [];

            // 1. Auto-Calculate Duration
            const days = itinerary.length;
            const nights = Math.max(0, days - 1);
            const durationStr = days > 0 ? `${days} Days / ${nights} Nights` : '';
            if (formData.duration !== durationStr) {
                handleChange('duration', durationStr);
            }

            // 2. Auto-Calculate Route
            // Extract unique locations/cities from itinerary
            const locations = itinerary
                .map((d: any) => d.location || d.city)
                .filter((l: string) => l) // remove empty
                .filter((v: string, i: number, a: string[]) => a.indexOf(v) === i); // unique

            const routeStr = locations.join(' -> ');
            if (formData.route !== routeStr) {
                handleChange('route', routeStr);
            }

            // 3. Auto-Calculate Product Code & Best Season
            // Product Code: COMPANY(TRQ) + REGION(Slug) + DURATION(Days) + UNIQUE(Random)
            if (formData.region_id && contextData?.regions) {
                const region = contextData.regions.find(r => String(r.id) === String(formData.region_id));
                if (region) {
                    // Best Season
                    if (formData.best_season !== region.detail_best_season) {
                        handleChange('best_season', region.detail_best_season);
                    }

                    // Product Code Construction
                    const companyCode = 'TRQ'; // Company Identifier
                    const regionCode = (region.slug || 'GEN').substring(0, 3).toUpperCase();
                    const durCode = (days || 0) + 'D';

                    // Only update if it's new/empty or strictly matches the auto-pattern to avoid overwriting custom codes
                    if (!formData.product_code || formData.product_code.startsWith('TRQ-')) {
                        // Preserve existing random part if we are just updating duration/region, or generate new if empty
                        const currentParts = (formData.product_code || '').split('-');
                        const uniqueId = (currentParts.length === 4) ? currentParts[3] : Math.floor(1000 + Math.random() * 9000); // 4 digits unique

                        const newCode = `${companyCode}-${regionCode}-${durCode}-${uniqueId}`;
                        if (formData.product_code !== newCode) {
                            handleChange('product_code', newCode);
                        }
                    }
                }
            }
        }
    }, [formData.package_itinerary_days, formData.region_id, schema.id]);


    const handleChange = (key: string, value: any) => {
        setFormData(prev => ({ ...prev, [key]: value }));
    };

    const isVisible = (col: ColumnDefinition) => {
        if (!col.visibleIf) return true;
        const { key, value, operator } = col.visibleIf;
        const formValue = formData[key];
        if (operator === 'neq') return formValue !== value;
        return formValue === value;
    };

    // --- Input Renderers ---

    const renderItineraryBuilder = (col: ColumnDefinition) => {
        const items = Array.isArray(formData[col.key]) ? formData[col.key] : [];
        const regionId = formData.region_id;

        const handleAddDay = () => {
            const newDay = {
                day: items.length + 1,
                title: '',
                description: '',
                location: '',
                accommodation_id: '',
                activities: []
            };
            handleChange(col.key, [...items, newDay]);
        };

        const handleUpdateDay = (idx: number, field: string, value: any) => {
            const newItems = [...items];

            // Intelligence: If Hotel is selected, auto-fill location
            if (field === 'accommodation_id' && contextData?.hotels) {
                const hotel = contextData.hotels.find(h => String(h.id) === String(value));
                if (hotel && !newItems[idx].location) {
                    newItems[idx].location = hotel.location; // Auto fill location
                }
            }

            newItems[idx] = { ...newItems[idx], [field]: value };
            handleChange(col.key, newItems);
        };

        const handleRemoveDay = (idx: number) => {
            const newItems = items.filter((_, i) => i !== idx).map((day: any, i) => ({ ...day, day: i + 1 })); // Re-index days
            handleChange(col.key, newItems);
        };

        // Filter Context Data based on Region
        const availableHotels = contextData?.hotels?.filter(h => !regionId || String(h.region_id) === String(regionId)) || [];
        const availableActivities = contextData?.activities?.filter(a => !regionId || String(a.region_id) === String(regionId)) || [];

        // Extract Locations for Dropdown
        const locations = Array.from(new Set(availableHotels.map(h => h.location).filter(Boolean)));

        return (
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <label className="text-xs uppercase font-bold text-slate-500">{col.label}</label>
                    <button onClick={handleAddDay} type="button" className="text-xs flex items-center gap-1 bg-brand-teal px-3 py-1.5 rounded-lg text-white font-bold hover:bg-brand-teal/80 transition-colors">
                        <Plus size={14} /> Add Day {items.length + 1}
                    </button>
                </div>

                {items.length === 0 && (
                    <div className="p-8 border border-dashed border-white/10 rounded-2xl text-center flex flex-col items-center gap-2">
                        <Calendar size={32} className="text-slate-600" />
                        <p className="text-slate-500 font-manrope">No days added to the itinerary yet.</p>
                        {!regionId && <p className="text-red-400 text-xs">Please select a Region above to unlock relevant hotels and activities.</p>}
                    </div>
                )}

                <div className="relative border-l border-brand-teal/20 ml-4 space-y-8">
                    {items.map((day: any, idx: number) => (
                        <div key={idx} className="relative pl-8">
                            {/* Timeline Node - Auto Day Number */}
                            <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-brand-black border-2 border-brand-teal flex items-center justify-center z-10 shadow-lg shadow-brand-teal/20">
                                <span className="text-[9px] font-bold text-white">{day.day}</span>
                            </div>

                            <div className="bg-white/5 border border-white/5 rounded-2xl p-5 hover:border-white/10 transition-all group hover:shadow-xl hover:shadow-black/50">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex-1 mr-4">
                                        <input
                                            type="text"
                                            value={day.title}
                                            onChange={(e) => handleUpdateDay(idx, 'title', e.target.value)}
                                            placeholder={`Day ${day.day} Title (e.g. Arrival)`}
                                            className="bg-transparent text-lg font-bold text-white placeholder:text-slate-600 outline-none w-full mb-2 border-b border-transparent focus:border-white/10 transition-colors"
                                        />
                                        {/* New Description Field */}
                                        <textarea
                                            value={day.description || ''}
                                            onChange={(e) => handleUpdateDay(idx, 'description', e.target.value)}
                                            placeholder="Description of the day's events..."
                                            className="w-full bg-black/20 border border-white/10 rounded-lg p-2 text-sm text-slate-300 placeholder:text-slate-600 outline-none focus:border-brand-teal resize-none min-h-[60px]"
                                            rows={2}
                                        />
                                    </div>
                                    <button onClick={() => handleRemoveDay(idx)} className="text-slate-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-white/5 rounded-lg">
                                        <Trash2 size={16} />
                                    </button>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Location Select - Dropdown of Available Hotel Locations */}
                                    <div>
                                        <label className="text-[10px] uppercase font-bold text-slate-500 mb-1 block flex items-center gap-1"><MapPin size={10} /> Location</label>
                                        <div className="relative">
                                            <select
                                                value={day.location || ''}
                                                onChange={(e) => handleUpdateDay(idx, 'location', e.target.value)}
                                                className="w-full bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:border-brand-teal outline-none appearance-none"
                                            >
                                                <option value="">Select Location...</option>
                                                {locations.map((loc: any) => <option key={loc} value={loc}>{loc}</option>)}
                                            </select>
                                            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">
                                                <ChevronDown size={14} />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Spacer/Placeholder */}
                                    <div className="hidden md:block"></div>

                                    {/* Accommodation Select (Rich) */}
                                    <div className="md:col-span-2">
                                        <label className="text-[10px] uppercase font-bold text-slate-500 mb-2 block flex items-center gap-1"><Star size={10} /> Accommodation</label>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto custom-scrollbar p-1 border border-white/5 rounded-lg bg-black/20">
                                            {availableHotels.map(hotel => (
                                                <RichSelectOption
                                                    key={hotel.id}
                                                    item={hotel}
                                                    type="hotel"
                                                    isSelected={String(day.accommodation_id) === String(hotel.id)}
                                                    onClick={() => handleUpdateDay(idx, 'accommodation_id', hotel.id)}
                                                />
                                            ))}
                                            {availableHotels.length === 0 && <p className="text-xs text-slate-500 p-2 italic text-center">No hotels found in {regionId ? 'this region' : '... select a region'}.</p>}
                                        </div>
                                    </div>

                                    {/* Activities Multi-Select (Rich) */}
                                    <div className="md:col-span-2">
                                        <label className="text-[10px] uppercase font-bold text-slate-500 mb-2 block flex items-center gap-1"><Sparkles size={10} /> Activities</label>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto custom-scrollbar p-1 border border-white/5 rounded-lg bg-black/20">
                                            {availableActivities.map(act => {
                                                const selectedIds = Array.isArray(day.activities) ? day.activities : [];
                                                const isSelected = selectedIds.includes(act.id); // Assuming we store IDs
                                                return (
                                                    <RichSelectOption
                                                        key={act.id}
                                                        item={act}
                                                        type="activity"
                                                        isSelected={isSelected}
                                                        onClick={() => {
                                                            const newIds = isSelected
                                                                ? selectedIds.filter((id: any) => id !== act.id)
                                                                : [...selectedIds, act.id];
                                                            handleUpdateDay(idx, 'activities', newIds);
                                                        }}
                                                    />
                                                );
                                            })}
                                            {availableActivities.length === 0 && <p className="text-xs text-slate-500 p-2 italic text-center">No activities found in this region.</p>}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    const renderNestedList = (col: ColumnDefinition) => {
        // Special Case for Itinerary
        if (schema.id === 'packages' && col.key === 'package_itinerary_days') {
            return renderItineraryBuilder(col);
        }

        const items = Array.isArray(formData[col.key]) ? formData[col.key] : [];

        const handleAddItem = () => {
            // Create empty object based on nested schema keys
            const newItem: any = {};
            col.nestedSchema?.forEach(subCol => {
                if (subCol.type !== 'section_header') {
                    newItem[subCol.key] = subCol.type === 'number' || subCol.type === 'currency' ? 0 : '';
                }
            });
            handleChange(col.key, [...items, newItem]);
        };

        const handleRemoveItem = (index: number) => {
            const newItems = [...items];
            newItems.splice(index, 1);
            handleChange(col.key, newItems);
        };

        const handleItemChange = (index: number, subKey: string, value: any) => {
            const newItems = [...items];
            newItems[index] = { ...newItems[index], [subKey]: value };
            handleChange(col.key, newItems);
        };

        return (
            <div className="space-y-3">
                <div className="flex justify-between items-center">
                    <label className="text-xs uppercase font-bold text-slate-500">{col.label}</label>
                    <button
                        onClick={handleAddItem}
                        type="button"
                        className="text-xs flex items-center gap-1 text-brand-teal hover:text-white transition-colors"
                    >
                        <Plus size={14} /> Add Item
                    </button>
                </div>

                <div className="space-y-3">
                    {items.length === 0 && (
                        <div className="p-4 border border-dashed border-white/10 rounded-xl text-center text-sm text-slate-600">
                            No items added yet.
                        </div>
                    )}
                    {items.map((item: any, idx: number) => (
                        <div key={idx} className="bg-black/20 border border-white/5 rounded-xl p-4 relative group">
                            <button
                                onClick={() => handleRemoveItem(idx)}
                                className="absolute top-2 right-2 p-1.5 text-slate-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all z-10"
                            >
                                <Trash2 size={14} />
                            </button>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {col.nestedSchema?.map(subCol => {
                                    if (subCol.type === 'section_header') return null; // Nested sections headers not supported yet visually
                                    const isFullWidth = subCol.type === 'longtext';
                                    return (
                                        <div key={subCol.key} className={isFullWidth ? 'col-span-full' : ''}>
                                            <label className="text-[10px] uppercase font-bold text-slate-600 mb-1 block">{subCol.label}</label>
                                            {subCol.type === 'longtext' ? (
                                                <textarea
                                                    value={item[subCol.key] || ''}
                                                    onChange={(e) => handleItemChange(idx, subCol.key, e.target.value)}
                                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:border-brand-teal outline-none"
                                                    rows={2}
                                                />
                                            ) : subCol.type === 'select' ? (
                                                <select
                                                    value={item[subCol.key] || ''}
                                                    onChange={(e) => handleItemChange(idx, subCol.key, e.target.value)}
                                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:border-brand-teal outline-none appearance-none"
                                                >
                                                    <option value="">Select...</option>
                                                    {subCol.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                                </select>
                                            ) : subCol.type === 'string_list' ? (
                                                <StringListInput
                                                    label={subCol.label}
                                                    value={Array.isArray(item[subCol.key]) ? item[subCol.key] : []}
                                                    onChange={(val) => handleItemChange(idx, subCol.key, val)}
                                                    suggestions={subCol.options}
                                                />
                                            ) : subCol.type === 'image' ? (
                                                <ImageUpload
                                                    label={subCol.label}
                                                    value={item[subCol.key] || ''}
                                                    onChange={(val) => handleItemChange(idx, subCol.key, val)}
                                                />
                                            ) : (
                                                <input
                                                    type={subCol.type === 'number' || subCol.type === 'currency' ? 'number' : 'text'}
                                                    value={item[subCol.key] || ''}
                                                    onChange={(e) => handleItemChange(idx, subCol.key, e.target.value)}
                                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:border-brand-teal outline-none"
                                                />
                                            )}
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    const renderField = (col: ColumnDefinition) => {
        if (!isVisible(col)) return null;

        // Note: Section Headers are handled in the grouping logic now.

        const value = formData[col.key] || '';

        // Specialized Renderers
        if (col.type === 'nested_list') return <div key={col.key}>{renderNestedList(col)}</div>;

        // Use the extracted component
        if (col.type === 'string_list') return (
            <div key={col.key}>
                <StringListInput
                    label={col.label}
                    value={Array.isArray(formData[col.key]) ? formData[col.key] : []}
                    onChange={(val) => handleChange(col.key, val)}
                    suggestions={col.options} // Pass options from schema as suggestions
                />
            </div>
        );

        // --- Standard Inputs ---

        // Relation (Multi-select or Single-select)
        if (col.type === 'relation' && col.relatedTable && contextData) {
            const options = contextData[col.relatedTable] || [];

            // Case: Multi-Select
            if (col.multiple) {
                const selectedIds: any[] = Array.isArray(value) ? value : [];
                return (
                    <div key={col.key} className="space-y-1">
                        <label className="text-xs uppercase font-bold text-slate-500">{col.label}</label>
                        <div className="grid grid-cols-1 gap-2 max-h-40 overflow-y-auto custom-scrollbar p-2 border border-slate-200 dark:border-white/5 rounded-xl bg-slate-50 dark:bg-black/20 transition-colors">
                            {options.map(opt => {
                                const isSelected = selectedIds.includes(opt.id);
                                return (
                                    <div
                                        key={opt.id}
                                        onClick={() => {
                                            const newIds = isSelected
                                                ? selectedIds.filter(id => id !== opt.id)
                                                : [...selectedIds, opt.id];
                                            handleChange(col.key, newIds);
                                        }}
                                        className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-colors ${isSelected ? 'bg-brand-teal/20 border border-brand-teal/50' : 'bg-white dark:bg-white/5 border border-slate-200 dark:border-transparent hover:bg-slate-100 dark:hover:bg-white/10'}`}
                                    >
                                        <span className="text-sm text-slate-800 dark:text-white">{col.displayField ? opt[col.displayField] : opt.id}</span>
                                        {isSelected && <Check size={14} className="text-brand-teal" />}
                                    </div>
                                );
                            })}
                            {options.length === 0 && <span className="text-xs text-slate-500">No options available.</span>}
                        </div>
                    </div>
                );
            }

            // Case: Single Select
            return (
                <div key={col.key} className="space-y-1">
                    <label className="text-xs uppercase font-bold text-slate-500">{col.label}</label>
                    <div className="relative">
                        <select
                            value={value}
                            onChange={e => handleChange(col.key, e.target.value)}
                            className="w-full bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:border-brand-teal outline-none appearance-none transition-colors"
                        >
                            <option value="">Select {col.label}</option>
                            {options.map(opt => (
                                <option key={opt.id} value={opt.id}>
                                    {col.displayField ? opt[col.displayField] : opt.id}
                                </option>
                            ))}
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">
                            <ChevronRight size={16} className="rotate-90" />
                        </div>
                    </div>
                </div>
            );
        }

        // Select
        if (col.type === 'select' && col.options) {
            return (
                <div key={col.key} className="space-y-1">
                    <label className="text-xs uppercase font-bold text-slate-500">{col.label}</label>
                    <div className="flex flex-wrap gap-2">
                        {col.options.map(opt => (
                            <button
                                key={opt}
                                type="button"
                                onClick={() => handleChange(col.key, opt)}
                                className={`px-3 py-2 rounded-lg text-sm transition-all border ${value === opt
                                    ? 'bg-brand-teal border-brand-teal text-white shadow-lg shadow-brand-teal/20'
                                    : 'bg-white dark:bg-white/5 border-slate-200 dark:border-transparent text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/10'
                                    }`}
                            >
                                {opt}
                            </button>
                        ))}
                    </div>
                </div>
            );
        }

        // Boolean
        if (col.type === 'boolean') {
            return (
                <div key={col.key} className="flex items-center gap-3 py-3">
                    <button
                        type="button"
                        onClick={() => handleChange(col.key, !value)}
                        className={`w-6 h-6 rounded border flex items-center justify-center transition-colors ${value ? 'bg-brand-teal border-brand-teal' : 'bg-transparent border-slate-300 dark:border-slate-500'}`}
                    >
                        {value && <Check size={14} className="text-white" />}
                    </button>
                    <label className="text-sm font-medium text-slate-800 dark:text-white select-none cursor-pointer" onClick={() => handleChange(col.key, !value)}>{col.label}</label>
                </div>
            );
        }


        if (col.type === 'image') {
            return (
                <div key={col.key}>
                    <ImageUpload
                        label={col.label}
                        value={value}
                        onChange={(val) => handleChange(col.key, val)}
                    />
                </div>
            );
        }

        // Long Text
        if (col.type === 'longtext') {
            return (
                <div key={col.key} className="space-y-1">
                    <div className="flex justify-between items-end">
                        <label className="text-xs uppercase font-bold text-slate-500">{col.label}</label>
                        {col.isAiEnabled && <span className="flex items-center gap-1 text-[10px] text-brand-gold bg-brand-gold/10 px-2 py-0.5 rounded-full"><Sparkles size={10} /> AI Auto-Fill</span>}
                    </div>
                    <textarea
                        value={value}
                        onChange={e => handleChange(col.key, e.target.value)}
                        rows={4}
                        className="w-full bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:border-brand-teal outline-none resize-none placeholder:text-slate-400 dark:placeholder:text-slate-600 transition-colors"
                        placeholder={col.placeholder || "Enter text..."}
                    />
                </div>
            );
        }

        // Default (Text, Number, Date, Currency)
        return (
            <div key={col.key} className="space-y-1">
                <label className="text-xs uppercase font-bold text-slate-500">{col.label}</label>
                <input
                    type={col.type === 'number' || col.type === 'currency' ? 'number' : col.type === 'date' ? 'date' : 'text'}
                    value={value}
                    onChange={e => handleChange(col.key, e.target.value)}
                    className="w-full bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:border-brand-teal outline-none placeholder:text-slate-400 dark:placeholder:text-slate-600 transition-colors"
                    placeholder={col.placeholder || "Enter value..."}
                    // Add readOnly if the field name suggests it's auto-calculated and we have data
                    readOnly={(col.key === 'product_code' || col.key === 'duration' || col.key === 'route' || col.key === 'best_season') && value !== '' && value !== 'Auto-Generated' && value !== 'Auto-Calculated' && value !== 'Auto-Fetched from Region'}
                />
            </div>
        );
    };

    const renderFormContent = () => {
        // Group fields by section header
        const groups: { header: ColumnDefinition | null; fields: string[] }[] = [];
        let currentGroup: { header: ColumnDefinition | null; fields: string[] } = { header: null, fields: [] };

        currentStepConfig.fields.forEach(fieldKey => {
            const col = schema.columns.find(c => c.key === fieldKey);
            if (!col) return;

            if (col.type === 'section_header') {
                if (currentGroup.fields.length > 0 || currentGroup.header) {
                    groups.push(currentGroup);
                }
                currentGroup = { header: col, fields: [] };
            } else {
                currentGroup.fields.push(fieldKey);
            }
        });
        // Add the last group
        if (currentGroup.fields.length > 0 || currentGroup.header) {
            groups.push(currentGroup);
        }

        return (
            <div className="space-y-10 pb-20">
                {groups.map((group, idx) => (
                    <div key={idx} className="animate-in fade-in duration-500">
                        {group.header && (
                            <div className="w-full pb-4 mb-6 border-b border-slate-200 dark:border-white/5 transition-colors">
                                <h4 className="text-slate-800 dark:text-white font-mont font-bold text-xl tracking-tight transition-colors">
                                    {group.header.label}
                                </h4>
                            </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
                            {group.fields.map(fieldKey => {
                                const col = schema.columns.find(c => c.key === fieldKey);
                                if (!col) return null;
                                const isFullWidth = col.type === 'longtext' || col.type === 'nested_list' || col.type === 'string_list' || col.type === 'image';
                                return (
                                    <div key={fieldKey} className={isFullWidth ? "col-span-1 md:col-span-2" : "col-span-1"}>
                                        {renderField(col)}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    // --- Render Full Page Layout ---

    return (
        <div className="flex flex-col h-full w-full bg-slate-50 dark:bg-brand-black absolute inset-0 z-20 animate-in slide-in-from-right duration-500 transition-colors">

            {/* 1. Header Bar */}
            <div className="h-20 flex-shrink-0 border-b border-slate-200 dark:border-white/10 bg-white/90 dark:bg-brand-surface/90 backdrop-blur-xl flex items-center justify-between px-8 relative z-20 transition-colors">
                <div className="flex items-center gap-4">
                    <button
                        onClick={onClose}
                        className="p-2 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/5 text-slate-400 hover:text-slate-800 dark:hover:text-white transition-colors"
                    >
                        <ArrowLeft size={24} />
                    </button>
                    <div>
                        <div className="flex items-center gap-2 text-xs text-slate-500 font-manrope uppercase tracking-widest mb-0.5">
                            {schema.label}
                            <ChevronRight size={12} />
                            {initialData?.id ? 'Edit' : 'Create'}
                        </div>
                        <h1 className="text-xl font-mont font-bold text-slate-800 dark:text-white tracking-tight transition-colors">
                            {formData['title'] || formData['name'] || formData['first_name'] || (initialData?.id ? `Item #${initialData.id}` : 'New Record')}
                        </h1>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={onClose}
                        className="px-6 py-2.5 rounded-xl text-sm font-bold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={() => onSave(formData)}
                        className="px-8 py-2.5 bg-brand-teal text-white rounded-xl font-bold text-sm uppercase tracking-wide hover:shadow-lg hover:shadow-brand-teal/20 transition-all flex items-center gap-2"
                    >
                        <Save size={18} /> Save Changes
                    </button>
                </div>
            </div>

            {/* 2. Main Content Area */}
            <div className="flex-1 flex overflow-hidden relative">

                {/* Sidebar Navigation (Wizard) */}
                {steps.length > 1 && (
                    <div className="w-64 flex-shrink-0 border-r border-slate-200 dark:border-white/5 bg-white dark:bg-brand-card/30 overflow-y-auto custom-scrollbar p-6 transition-colors">
                        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">Sections</h3>
                        <div className="space-y-1 relative">
                            {/* Progress Line */}
                            <div className="absolute left-[11px] top-3 bottom-3 w-[1px] bg-slate-200 dark:bg-white/10 z-0" />

                            {steps.map((s, i) => {
                                const isActive = i === currentStep;
                                const isCompleted = i < currentStep;
                                return (
                                    <button
                                        key={i}
                                        onClick={() => setCurrentStep(i)}
                                        className={`w-full text-left relative z-10 flex items-center gap-4 group py-3`}
                                    >
                                        <div className={`w-6 h-6 rounded-full flex items-center justify-center border transition-all duration-300 flex-shrink-0 ${isActive ? 'bg-brand-teal border-brand-teal shadow-lg shadow-brand-teal/20' :
                                            isCompleted ? 'bg-brand-teal/20 border-brand-teal text-brand-teal' :
                                                'bg-slate-100 dark:bg-brand-black border-slate-300 dark:border-white/20 text-slate-400 dark:text-slate-500'
                                            }`}>
                                            {isCompleted ? <Check size={12} /> : <span className={`text-[10px] font-bold ${isActive ? 'text-white' : ''}`}>{i + 1}</span>}
                                        </div>
                                        <div>
                                            <span className={`block text-sm font-bold transition-colors ${isActive ? 'text-slate-800 dark:text-white' : 'text-slate-500 group-hover:text-slate-700 dark:group-hover:text-slate-300'}`}>
                                                {s.title}
                                            </span>
                                            {s.description && (
                                                <span className="text-[10px] text-slate-400 dark:text-slate-600 block leading-tight mt-0.5 max-w-[140px]">
                                                    {s.description}
                                                </span>
                                            )}
                                        </div>
                                    </button>
                                )
                            })}
                        </div>
                    </div>
                )}

                {/* Form Area */}
                <div className="flex-1 overflow-y-auto custom-scrollbar p-8 lg:p-12">
                    <div className="max-w-4xl mx-auto">
                        {renderFormContent()}

                        {/* Pagination / Navigation Actions */}
                        <div className="flex justify-between mt-12 pt-8 border-t border-slate-200 dark:border-white/10">
                            <button
                                onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
                                disabled={currentStep === 0}
                                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-colors ${currentStep === 0 ? 'opacity-0 pointer-events-none' : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'}`}
                            >
                                <ChevronLeft size={18} /> Previous
                            </button>

                            {currentStep < steps.length - 1 ? (
                                <button
                                    onClick={() => setCurrentStep(prev => Math.min(steps.length - 1, prev + 1))}
                                    className="flex items-center gap-2 px-8 py-3 bg-slate-800 dark:bg-white text-white dark:text-brand-black rounded-xl font-bold hover:bg-slate-700 dark:hover:bg-white/90 transition-colors shadow-lg"
                                >
                                    Next Step <ChevronRight size={18} />
                                </button>
                            ) : (
                                <button
                                    onClick={() => onSave(formData)}
                                    className="flex items-center gap-2 px-8 py-3 bg-brand-teal text-white rounded-xl font-bold hover:shadow-lg hover:shadow-brand-teal/20 transition-all"
                                >
                                    <Save size={18} /> Complete & Save
                                </button>
                            )}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};