/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMemo } from 'react';

import { UseAssignmentLayoutProps } from "../models/hooks/useAssignmentLayout";

/**
 * Hook para estandarizar la lógica de selección, datos derivados y filtrado
 * para el componente AssignmentPageLayout.
 */
export function useAssignmentLayout<T, K>({
    entities,
    selectedId,
    workingItems,
    dispatch,
    entityNameKey = 'name',
    getDisplayName
}: UseAssignmentLayoutProps<T, K>) {
    
    // 1. Selección de Entidad
    const selectedEntity = useMemo(() => 
        entities.find((e: any) => (e.id === selectedId || e.profile?.id === selectedId)),
        [entities, selectedId]
    );

    const isSelected = !!selectedId;

    // 2. Formateo de Nombre a Mostrar
    const displayName = useMemo(() => {
        if (!selectedEntity) return "";
        if (getDisplayName) return getDisplayName(selectedEntity);
        
        const profile = (selectedEntity as any).profile;
        if (profile) {
            const firstName = profile.first_name || '';
            const lastName = profile.last_name || '';
            return `${firstName} ${lastName}`.trim();
        }
        
        return (selectedEntity as any)[entityNameKey] || "";
    }, [selectedEntity, getDisplayName, entityNameKey]);

    const itemsCount = workingItems?.length || 0;

    // 3. Handlers de Filtrado para Tablas (disponibles/actuales)
    const filterHandlers = useMemo(() => ({
        handleFilteredData: (data: any[]) => dispatch?.({ type: "SET_FILTERED_DATA", payload: data }),
        handleSearch: (val: string) => dispatch?.({ type: "SET_FILTER", field: "search", value: val }),
        handleFilterChange: (field: string, value: any) => dispatch?.({ type: "SET_FILTER", field, value }),
        handleClear: () => dispatch?.({ type: "RESET_FILTERS" }),
    }), [dispatch]);

    /**
     * Helper para mapear cambios en filtros principales (Selects superiores)
     * @param actionsMap Mapa de nombre de campo a función de acción (ej. { career_id: handleCareerChange })
     */
    const handleMainFilterChange = (actionsMap: Record<string, (val: any) => void>) => 
        (name: string, value: any) => {
            if (actionsMap[name]) {
                actionsMap[name](value);
            }
        };

    return {
        isSelected,
        selectedEntity,
        displayName,
        itemsCount,
        filterHandlers,
        handleMainFilterChange
    };
}
