import { SpecificCreateUpdateModalProps } from "../CreateUpdateModal";
import { Evaluation } from "../../../Pages/Evaluation/Evaluation";
import { Rubric } from "../../../Pages/Rubric/Rubric";

export interface EvaluationModalProps extends SpecificCreateUpdateModalProps {
  evaluations?: Evaluation[];
  rubrics?: Rubric[];
  loading? : boolean;
  isLockedFields?: boolean;
}
