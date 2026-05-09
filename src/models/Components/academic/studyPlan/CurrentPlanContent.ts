import { StudyPlan } from "../../../Pages/Academic/StudyPlan";
import { Subject } from "../../../Pages/Academic/Subject";

export interface CurrentPlanContentProps {
    filterByName: string;
    selectedYear: number | null;
    selectedVersion: { major: number; minor: number } | null;
    workingPlanItems: StudyPlan['subject'];
    subjects: Subject[];
    onSearch: (searchTerm: string) => void;
    onClear: () => void;
    handleCreateStudyPlan: () => void;
    handleEditStudyPlan: (item: StudyPlan['subject'][number]) => void;
    handleRemoveItem: (item: StudyPlan['subject'][number]) => void;
}