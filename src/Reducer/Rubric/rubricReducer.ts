import { Rubric } from "../../models/Pages/Rubric/Rubric";
import { createBaseReducer, BaseState, BaseAction } from "../BaseReducer";

export type RubricFilterState = {
  search: string;
  status: string;
};

export type RubricState = BaseState<Rubric, Rubric, RubricFilterState>;
export type RubricAction = BaseAction<Rubric, Rubric, RubricFilterState>;

export const initialFilters: RubricFilterState = {
  search: "",
  status: "",
};

const { initialState, reducer } = createBaseReducer<Rubric, Rubric, RubricFilterState>(initialFilters);

export const initialRubricState = initialState;
export const rubricReducer = reducer;
