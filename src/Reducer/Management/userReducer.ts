import { Student, RegisterStudent } from "../../models/Users/Student";
import { Teacher, RegisterTeacher } from "../../models/Users/Teacher";
import { createBaseReducer, BaseState, BaseAction } from "../BaseReducer";

export type UserFilterState = {
  search: string;
  role: string;
  status: string;
};

type UserType = Student | Teacher;
type UserCreateType = RegisterStudent | RegisterTeacher;

export type UserState = BaseState<UserType, UserCreateType, UserFilterState>;
export type UserAction = BaseAction<UserType, UserCreateType, UserFilterState>;

export const initialFilters: UserFilterState = {
  search: "",
  role: "",
  status: "",
};

const { initialState, reducer } = createBaseReducer<UserType, UserCreateType, UserFilterState>(initialFilters);

export const initialUserState = initialState;
export const userReducer = reducer;
