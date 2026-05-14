import { Enrollment } from "../../models/Pages/Management/Enrollments";
import { Group } from "../../models/Pages/Academic/Group";
import { Student } from "../../models/Pages/Management/Users/Student";
import { BaseState, BaseAction } from "../BaseReducer";
import { Subject } from "../../models/Pages/Academic/Subject";

export type EnrollmentsFilterState = {
  search: string;
  status: string;
  [key: string]: any;
};

export type EnrollmentsState = BaseState<Group, Group, EnrollmentsFilterState> & {
  students: Student[];
  groups: Group[];
  subjects: Subject[];
  enrollments: Enrollment[];
  selectedStudent: string;
  workingEnrollments: Enrollment[];
};

export type EnrollmentsAction =
  | BaseAction<Group, Group, EnrollmentsFilterState>
  | { type: "SET_STUDENTS"; payload: Student[] }
  | { type: "SET_GROUPS"; payload: Group[] }
  | { type: "SET_SUBJECTS"; payload: Subject[] }
  | { type: "SET_SELECTED_STUDENT"; payload: string }
  | { type: "SET_WORKING_ENROLLMENTS"; payload: Enrollment[] };

export const initialEnrollmentsState: EnrollmentsState = {
  data: [],
  filteredData: [],
  filters: {
    search: "",
    status: "",
  },
  createModal: { isOpen: false, selectedItem: null },
  statusModal: { isOpen: false, item: null },
  deleteModal: { isOpen: false, item: null },
  students: [],
  groups: [],
  subjects: [],
  enrollments: [],
  selectedStudent: "",
  workingEnrollments: [],
};

export const enrollmentsReducer = (state: EnrollmentsState, action: EnrollmentsAction): EnrollmentsState => {
  switch (action.type) {
    case "SET_STUDENTS":
      return { ...state, students: action.payload };
    case "SET_GROUPS":
      return { ...state, groups: action.payload, data: action.payload };
    case "SET_SUBJECTS":
      return { ...state, subjects: action.payload };
    case "SET_SELECTED_STUDENT":
      return { ...state, selectedStudent: action.payload };
    case "SET_WORKING_ENROLLMENTS":
      return { ...state, workingEnrollments: action.payload };
    case "SET_FILTER":
      return {
        ...state,
        filters: { ...state.filters, [action.field]: action.value },
      };
    case "SET_FILTERED_DATA":
      return { ...state, filteredData: action.payload };
    default:
      return state;
  }
};
