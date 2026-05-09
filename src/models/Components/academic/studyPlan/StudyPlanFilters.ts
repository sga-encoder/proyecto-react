export interface StudyPlanFiltersProps {
    careers: any[];
    uniquePlanNames: string[];
    dynamicYears: number[];
    dynamicVersions: string[];
    selectedCareer: string;
    selectedYear: number | null;
    filterByName: string;
    selectedVersion: { major: number; minor: number } | null;
    hasUnsavedChanges: boolean;
    isCurrentPlanPublished: boolean;
    onFilterChange: (name: string, value: string) => void;
    onSaveDraft: () => void;
    onRename: () => void;
    onCreatePlan: () => void;
    onPublish: () => void;
}