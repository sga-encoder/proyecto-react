import { Semester } from "../../../Pages/Academic/Semester";

export interface CreateUpdateSemesterFormProps {
    data?: Semester;
    onSuccess?: () => void;
    onCancel?: () => void;
}