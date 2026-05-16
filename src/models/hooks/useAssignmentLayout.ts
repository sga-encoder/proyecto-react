import React from "react";

export interface UseAssignmentLayoutProps<T, K> {
    entities: T[];
    selectedId: string | number | null | undefined;
    workingItems: K[];
    dispatch?: React.Dispatch<any>;
    entityNameKey?: string;
    getDisplayName?: (entity: T) => string;
}
