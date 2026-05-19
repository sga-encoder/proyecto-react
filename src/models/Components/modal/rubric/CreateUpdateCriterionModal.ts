import { Criterion } from "../../../Pages/Rubric/Criterion";

export interface CreateUpdateCriterionModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    onSave: (values: any) => Promise<void>;
    data?: Criterion | null;
    rubricId?: string;
    criteria?: Criterion[];
}
