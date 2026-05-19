import { Subject } from "../../models/Pages/Academic/Subject";
import { createBaseReducer, BaseState, BaseAction } from "../BaseReducer";

export type SubjectFilterState = {
  search: string;
  status: string;
};

export type SubjectState = BaseState<Subject, Subject, SubjectFilterState>;
export type SubjectAction = BaseAction<Subject, Subject, SubjectFilterState>;

export const initialFilters: SubjectFilterState = {
  search: "",
  status: "",
};

const { initialState, reducer } = createBaseReducer<Subject, Subject, SubjectFilterState>(initialFilters);

export const initialSubjectState = initialState;
export const subjectReducer = reducer;
