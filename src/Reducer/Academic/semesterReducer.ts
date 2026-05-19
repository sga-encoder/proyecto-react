import { Semester } from "../../models/Pages/Academic/Semester";
import { createBaseReducer, BaseState, BaseAction } from "../BaseReducer";

export type SemesterFilterState = {
    search: string;
    status: string;
};

export type SemesterState = BaseState<Semester, Semester, SemesterFilterState>;
export type SemesterAction = BaseAction<Semester, Semester, SemesterFilterState>;

export const initialFilters: SemesterFilterState = {
    search: "",
    status: "",
};

const { initialState, reducer } = createBaseReducer<Semester, Semester, SemesterFilterState>(initialFilters);

export const initialSemesterState = initialState;
export const semesterReducer = reducer;