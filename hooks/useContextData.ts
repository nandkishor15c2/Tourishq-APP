import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { TableSchema, TableData } from '../types';

export const useContextData = (schema: TableSchema) => {
    const [contextData, setContextData] = useState<Record<string, TableData[]>>({});
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchContext = async () => {
            setIsLoading(true);
            const relationColumns = schema.columns.filter(col => col.type === 'relation' && col.relatedTable);

            if (relationColumns.length === 0) {
                setContextData({});
                setIsLoading(false);
                return;
            }

            const newContext: Record<string, TableData[]> = {};

            // Parallel fetch for all relations
            await Promise.all(relationColumns.map(async (col) => {
                if (!col.relatedTable) return;

                // Avoid refetching if multiple columns point to same table (though unlikely)
                if (newContext[col.relatedTable]) return;

                const displayField = col.displayField || 'title'; // default fallback
                try {
                    const { data } = await supabase
                        .from(col.relatedTable)
                        .select(`id, ${displayField}`)
                        .order(displayField, { ascending: true });

                    if (data) {
                        newContext[col.relatedTable] = data;
                    }
                } catch (err) {
                    console.error(`Error fetching context for ${col.relatedTable}:`, err);
                }
            }));

            setContextData(newContext);
            setIsLoading(false);
        };

        fetchContext();
    }, [schema]);

    return { contextData, isLoading };
};
