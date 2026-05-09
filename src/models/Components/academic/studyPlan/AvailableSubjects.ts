import { Subject } from "../../../Pages/Academic/Subject";

export interface AvailableSubjectsProps {
    subjectsAvailableToAdd: Subject[];
    filteredData: Subject[];
    filters: any;
    isPlanSelected: boolean;
    subjectsInCurrentPlanIds: Set<string>;
    handleFilteredData: (data: any[]) => void;
    handleSearch: (query: string) => void;
    handleFilterChange: (name: string, value: string) => void;
    handleClear: () => void;
    handleCreateStudyPlan: (subject: Subject) => void;
}