import { Evaluation } from "../../../Pages/Evaluation/Evaluation";
import { Rubric } from "../../../Pages/Rubric/Rubric";
import { CreateUpdateFormProps } from "../../modal/CreateUpdateModal";

export interface CreateUpdateEvaluationFormProps extends CreateUpdateFormProps<Evaluation> {
    evaluations?: Evaluation[];
    rubrics?: Rubric[];
    loading? : boolean;
    isLockedFields?: boolean;
}
