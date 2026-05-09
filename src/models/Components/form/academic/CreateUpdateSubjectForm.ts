import { Subject } from "../../../Pages/Academic/Subject";

export interface CreateUpdateSubjectFormProps {
    data?: Subject;
    onSuccess?: () => void;
    onCancel?: () => void;
}