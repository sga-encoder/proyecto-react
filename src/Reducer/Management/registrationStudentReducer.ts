import { RegistrationStudent } from "../../models/Pages/Management/RegistrationStudent";
import { Career } from "../../models/Pages/Academic/Career";
import { Student } from "../../models/Pages/Management/Users/Student";
import { createBaseReducer, BaseState, BaseAction } from "../BaseReducer";

export type RegistrationStudentFilterState = {
  search: string;
  status: string;
};

export type RegistrationStudentState = BaseState<RegistrationStudent, RegistrationStudent, RegistrationStudentFilterState> & {
  careers: Career[];
  students: Student[];
};

export type RegistrationStudentAction =
  | BaseAction<RegistrationStudent, RegistrationStudent, RegistrationStudentFilterState>
  | { type: "SET_CAREERS"; payload: Career[] }
  | { type: "SET_STUDENTS"; payload: Student[] };

export const initialFilters: RegistrationStudentFilterState = {
  search: "",
  status: "",
};

const { initialState: baseInitialState, reducer: baseReducer } = createBaseReducer<RegistrationStudent, RegistrationStudent, RegistrationStudentFilterState>(initialFilters);

export const initialRegistrationStudentState: RegistrationStudentState = {
  ...baseInitialState,
  careers: [],
  students: [],
};

export const registrationStudentReducer = (
  state: RegistrationStudentState,
  action: RegistrationStudentAction
): RegistrationStudentState => {
  switch (action.type) {
    case "SET_CAREERS":
      return { ...state, careers: action.payload };
    case "SET_STUDENTS":
      return { ...state, students: action.payload };
    default:
      return baseReducer(state, action as any) as RegistrationStudentState;
  }
};
