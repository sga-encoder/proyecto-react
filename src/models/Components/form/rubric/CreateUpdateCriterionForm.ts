import { Criterion } from "../../../Pages/Rubric/Criterion";
import { CreateUpdateFormProps } from "../../modal/CreateUpdateModal";

export interface CreateUpdateCriterionFormProps extends CreateUpdateFormProps<Criterion> {
    rubricId?: string;
    criteria?: Criterion[];
}
