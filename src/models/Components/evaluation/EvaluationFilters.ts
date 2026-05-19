import React from "react";
import { EvaluationState, EvaluationAction } from "../../../Reducer/Evaluation/evaluationReducer";

export interface EvaluationFiltersProps {
  state: EvaluationState;
  dispatch: React.Dispatch<EvaluationAction>;
}
