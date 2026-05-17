import { Criterion } from "../../models/Pages/Rubric/Criterion";
import { createBaseReducer, BaseState, BaseAction } from "../BaseReducer";

export type CriterionFilterState = {
  search: string;
  status: string;
};

export type CriterionState = BaseState<Criterion, Criterion, CriterionFilterState>;
export type CriterionAction = BaseAction<Criterion, Criterion, CriterionFilterState>;

export const initialCriterionFilters: CriterionFilterState = {
  search: "",
  status: "",
};

const { initialState, reducer } = createBaseReducer<Criterion, Criterion, CriterionFilterState>(initialCriterionFilters);

export const initialCriterionState = initialState;
export const criterionReducer = reducer;
