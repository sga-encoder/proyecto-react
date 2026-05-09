import { Career } from "../../../Pages/Academic/Career";

export interface CreateUpdateCareerFormProps {
    data?: Career;
    onSuccess?: () => void;
    onCancel?: () => void;
}