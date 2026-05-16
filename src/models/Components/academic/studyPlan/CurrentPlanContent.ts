import { StudyPlan } from "../../../Pages/Academic/StudyPlan";

export interface CurrentPlanContentProps {
    filterByName: string;
    selectedYear: number | null;
    selectedVersion: { major: number; minor: number } | null;
    workingPlanItems: StudyPlan['subject'];
    onSearch: (searchTerm: string) => void;
    onClear: () => void;
    handleRemoveItem: (item: StudyPlan['subject'][number]) => void;
}