import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { TableData } from '../types';

interface UseTableMutationsProps {
    tableName: string;
}

export const useTableMutations = ({ tableName }: UseTableMutationsProps) => {
    const [isMutating, setIsMutating] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const deleteItem = async (id: number) => {
        setIsMutating(true);
        setError(null);
        try {
            const { error: err } = await supabase.from(tableName).delete().eq('id', id);
            if (err) throw err;
            return true;
        } catch (err: any) {
            console.error(`Error deleting from ${tableName}:`, err);
            setError(err.message);
            return false;
        } finally {
            setIsMutating(false);
        }
    };

    const saveItem = async (item: TableData) => {
        setIsMutating(true);
        setError(null);

        try {
            // 1. Identify Children Tables & Special Fields
            const childKeys: Record<string, string[]> = {
                packages: ['package_itinerary_days', 'package_gallery', 'package_faqs'],
                regions: ['region_seasonal_data', 'region_content_sections'],
                hotels: ['hotel_rooms', 'hotel_gallery']
            };

            const keysToSeparate = childKeys[tableName] || [];

            // 2. Prepare Parent & Children Data
            const parentData = { ...item };
            const childrenData: Record<string, any[]> = {};

            // Strip children from parent
            keysToSeparate.forEach(key => {
                childrenData[key] = parentData[key] || [];
                delete parentData[key];
            });

            // Special handling for many-to-many (if any needed, e.g. package_offers)
            if (tableName === 'packages' && parentData.package_offers) {
                delete parentData['package_offers'];
            }

            // Sanitization
            // Remove 'id' if it's new/empty to let DB auto-increment (though usually we pass undefined)
            // Remove 'created_at' to let DB handle it
            const { id: parentId, created_at, ...cleanParentData } = parentData;

            let savedParentId = parentId;

            // 3. Insert or Update Parent
            if (parentId) {
                // Update
                const { error: updateError } = await supabase
                    .from(tableName)
                    .update(cleanParentData)
                    .eq('id', parentId);
                if (updateError) throw updateError;
            } else {
                // Create
                const { data: newParent, error: insertError } = await supabase
                    .from(tableName)
                    .insert([cleanParentData])
                    .select()
                    .single();
                if (insertError) throw insertError;
                if (newParent) savedParentId = newParent.id;
            }

            // 4. Handle Children (Delete & Replace Strategy)
            if (savedParentId && keysToSeparate.length > 0) {
                const parentIdCol = tableName === 'regions' ? 'region_id' : tableName === 'hotels' ? 'hotel_id' : 'package_id';

                await Promise.all(keysToSeparate.map(async (key) => {
                    // A. Delete existing
                    await supabase.from(key).delete().eq(parentIdCol, savedParentId);

                    // B. Insert new
                    if (childrenData[key] && childrenData[key].length > 0) {
                        const childrenToInsert = childrenData[key].map(child => {
                            const { id, ...rest } = child; // strip child IDs to force new
                            return {
                                ...rest,
                                [parentIdCol]: savedParentId
                            };
                        });

                        const { error: childError } = await supabase.from(key).insert(childrenToInsert);
                        if (childError) {
                            console.error(`Error saving children for ${key}:`, childError);
                            // We don't throw here to avoid failing the whole op if just one child fails? 
                            // Or should we? For now logs.
                        }
                    }
                }));
            }

            return true;

        } catch (err: any) {
            console.error(`Error saving to ${tableName}:`, err);
            setError(err.message);
            return false;
        } finally {
            setIsMutating(false);
        }
    };

    return { deleteItem, saveItem, isMutating, error };
};
