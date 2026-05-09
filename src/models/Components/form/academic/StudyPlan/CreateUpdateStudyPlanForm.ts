import { Subject } from "../../../../Pages/Academic/Subject";
import { StudyPlan } from "../../../../Pages/Academic/StudyPlan";

export interface CreateUpdateStudyPlanFormProps {
    onFormSubmit?: (values: any) => void;
    onSuccess?: () => void;
    onCancel?: () => void;
    data?: StudyPlan['subject'][number];
    subjects: Subject[];
    selectedSubject?: Subject;
    planName?: string;
    year?: number;
    careerId?: string;
    isPublished?: boolean;
}