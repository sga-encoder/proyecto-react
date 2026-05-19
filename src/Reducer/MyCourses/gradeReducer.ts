import { Grade } from "../../models/Pages/MyCourses/Grade";
import { createBaseReducer, BaseState, BaseAction } from "../BaseReducer";

export type GradeFilterState = {
  search: string;
  status: string;
};

export type GradeState = BaseState<Grade, Grade, GradeFilterState>;
export type GradeAction = BaseAction<Grade, Grade, GradeFilterState>;

export const initialFilters: GradeFilterState = {
  search: "",
  status: "",
};

const { initialState, reducer } = createBaseReducer<Grade, Grade, GradeFilterState>(initialFilters);

export const initialGradeState = initialState;
export const gradeReducer = reducer;
