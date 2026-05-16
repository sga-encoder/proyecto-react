import React from "react";

export interface AssignmentPageLayoutProps {
    title: string;
    description?: string;
    breadcrumb: string;
    filtersSlot: React.ReactNode;
    summarySlot?: React.ReactNode;
    isEntitySelected: boolean;
    availableSlot: React.ReactNode;
    currentSlot: React.ReactNode;
    modalsSlot?: React.ReactNode;
    isLoading?: boolean;
}

