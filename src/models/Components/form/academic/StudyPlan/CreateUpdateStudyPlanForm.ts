import { Subject } from "../../../../Pages/Academic/Subject";
import { StudyPlan } from "../../../../Pages/Academic/StudyPlan";
import { CreateUpdateFormProps } from "../../../modal/CreateUpdateModal";

export interface CreateUpdateStudyPlanFormProps extends CreateUpdateFormProps<StudyPlan['subject'][number]> {
    onFormSubmit?: (values: any) => void;
    subjects: Subject[];
    selectedSubject?: Subject;
    planName?: string;
    year?: number;
    careerId?: string;
    isPublished?: boolean;
}