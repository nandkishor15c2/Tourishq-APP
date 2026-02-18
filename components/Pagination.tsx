import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
    page: number;
    total: number;
    pageSize: number;
    onChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({ page, total, pageSize, onChange }) => {
    const totalPages = Math.ceil(total / pageSize);

    if (totalPages <= 1) return null;

    return (
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200 dark:border-white/10 bg-white dark:bg-brand-surface rounded-b-3xl">
            <div className="text-sm text-slate-500 dark:text-slate-400">
                Showing <span className="font-bold text-slate-800 dark:text-white">{(page - 1) * pageSize + 1}</span> to <span className="font-bold text-slate-800 dark:text-white">{Math.min(page * pageSize, total)}</span> of <span className="font-bold text-slate-800 dark:text-white">{total}</span> results
            </div>

            <div className="flex items-center gap-2">
                <button
                    onClick={() => onChange(page - 1)}
                    disabled={page === 1}
                    className="p-2 rounded-lg border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5 disabled:opacity-50 disabled:cursor-not-allowed text-slate-600 dark:text-slate-300 transition-colors"
                >
                    <ChevronLeft size={16} />
                </button>

                <div className="flex items-center gap-1">
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                        // Logic to show sliding window of pages could go here, for now simple 1-5 or based on current
                        let p = i + 1;
                        if (totalPages > 5 && page > 3) {
                            p = page - 3 + i;
                            if (p > totalPages) p = totalPages - (4 - i);
                        }

                        return (
                            <button
                                key={p}
                                onClick={() => onChange(p)}
                                className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${page === p
                                        ? 'bg-brand-teal text-white shadow-lg shadow-brand-teal/20'
                                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5'
                                    }`}
                            >
                                {p}
                            </button>
                        )
                    })}
                </div>

                <button
                    onClick={() => onChange(page + 1)}
                    disabled={page === totalPages}
                    className="p-2 rounded-lg border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5 disabled:opacity-50 disabled:cursor-not-allowed text-slate-600 dark:text-slate-300 transition-colors"
                >
                    <ChevronRight size={16} />
                </button>
            </div>
        </div>
    );
};
