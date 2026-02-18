import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { TableData } from '../types';

interface UseTableDataProps {
    tableName: string;
    pageSize?: number;
    initialPage?: number;
    page?: number; // Controlled page
    searchQuery?: string;
    searchColumns?: string[]; // Columns to search in (OR condition)
}

export interface UseTableDataReturn {
    data: TableData[];
    count: number;
    page: number;
    setPage: (page: number) => void;
    isLoading: boolean;
    error: string | null;
    refresh: () => void;
}

export const useTableData = ({
    tableName,
    pageSize = 10,
    initialPage = 1,
    page: controlledPage,
    searchQuery = '',
    searchColumns = ['title', 'name', 'slug']
}: UseTableDataProps): UseTableDataReturn => {
    const [data, setData] = useState<TableData[]>([]);
    const [count, setCount] = useState<number>(0);
    const [internalPage, setInternalPage] = useState<number>(initialPage);

    // Use controlled page if provided, otherwise internal state
    const page = controlledPage !== undefined ? controlledPage : internalPage;
    const setPage = controlledPage !== undefined ? () => { } : setInternalPage; // If controlled, setter doesn't update internal param

    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [refreshTrigger, setRefreshTrigger] = useState<number>(0);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            setError(null);

            try {
                // 1. Calculate Range
                const start = (page - 1) * pageSize;
                const end = start + pageSize - 1;

                // 2. Build Query
                let query = supabase
                    .from(tableName)
                    .select('*', { count: 'exact' });

                // 3. Apply Search (if any)
                if (searchQuery && searchColumns.length > 0) {
                    // "title.ilike.%query%,slug.ilike.%query%"
                    const orCondition = searchColumns
                        .map(col => `${col}.ilike.%${searchQuery}%`)
                        .join(',');
                    query = query.or(orCondition);
                }

                // 4. Apply Range (Pagination)
                query = query.range(start, end).order('id', { ascending: false }); // Default sort by newest

                // --- RELATIONAL FETCHING (Specific to tables) ---
                // We override the select for specific tables to get relations
                if (tableName === 'packages') {
                    query = supabase
                        .from(tableName)
                        .select('*, package_itinerary_days(*), package_gallery(*), package_faqs(*), package_offers(offers(*))', { count: 'exact' });
                    if (searchQuery) {
                        const orCondition = searchColumns
                            .map(col => `${col}.ilike.%${searchQuery}%`)
                            .join(',');
                        query = query.or(orCondition);
                    }
                    query = query.range(start, end).order('id', { ascending: false });
                } else if (tableName === 'regions') {
                    query = supabase
                        .from(tableName)
                        .select('*, region_seasonal_data(*), region_content_sections(*)', { count: 'exact' });
                    if (searchQuery) {
                        const orCondition = searchColumns
                            .map(col => `${col}.ilike.%${searchQuery}%`)
                            .join(',');
                        query = query.or(orCondition);
                    }
                    query = query.range(start, end).order('id', { ascending: false });
                } else if (tableName === 'hotels') {
                    query = supabase
                        .from(tableName)
                        .select('*, hotel_rooms(*), hotel_gallery(*)', { count: 'exact' });
                    if (searchQuery) {
                        const orCondition = searchColumns
                            .map(col => `${col}.ilike.%${searchQuery}%`)
                            .join(',');
                        query = query.or(orCondition);
                    }
                    query = query.range(start, end).order('id', { ascending: false });
                }


                const { data: fetchedData, error: fetchError, count: totalCount } = await query;

                if (fetchError) throw fetchError;

                setData(fetchedData as TableData[]);
                setCount(totalCount || 0);

            } catch (err: any) {
                console.error(`Error fetching ${tableName}:`, err);
                setError(err.message || 'Failed to fetch data');
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, [tableName, page, pageSize, searchQuery, refreshTrigger]);

    const refresh = () => setRefreshTrigger(prev => prev + 1);

    return { data, count, page, setPage, isLoading, error, refresh };
};
