import { Group } from "../../models/Pages/Academic/Group";
import { Teacher } from "../../models/Pages/Management/Users/Teacher";
import { BaseState, BaseAction } from "../BaseReducer";
import { Subject } from "../../models/Pages/Academic/Subject";

export type TeacherAssignmentsFilterState = {
  search: string;
  status: string;
  [key: string]: any;
};

export type TeacherAssignmentsState = BaseState<Group, Group, TeacherAssignmentsFilterState> & {
  teachers: Teacher[];
  groups: Group[];
  subjects: Subject[];
  selectedTeacher: string;
  workingGroups: Group[];
};

export type TeacherAssignmentsAction =
  | BaseAction<Group, Group, TeacherAssignmentsFilterState>
  | { type: "SET_TEACHERS"; payload: Teacher[] }
  | { type: "SET_GROUPS"; payload: Group[] }
  | { type: "SET_SUBJECTS"; payload: Subject[] }
  | { type: "SET_SELECTED_TEACHER"; payload: string }
  | { type: "SET_WORKING_GROUPS"; payload: Group[] };

export const initialTeacherAssignmentsState: TeacherAssignmentsState = {
  data: [],
  filteredData: [],
  filters: {
    search: "",
    status: "",
  },
  createModal: { isOpen: false, selectedItem: null },
  statusModal: { isOpen: false, item: null },
  deleteModal: { isOpen: false, item: null },
  teachers: [],
  groups: [],
  subjects: [],
  selectedTeacher: "",
  workingGroups: [],
};

export const teacherAssignmentsReducer = (
  state: TeacherAssignmentsState,
  action: TeacherAssignmentsAction
): TeacherAssignmentsState => {
  switch (action.type) {
    case "SET_TEACHERS":
      return { ...state, teachers: action.payload };
    case "SET_GROUPS":
      return { ...state, groups: action.payload, data: action.payload };
    case "SET_SUBJECTS":
      return { ...state, subjects: action.payload };
    case "SET_SELECTED_TEACHER":
      return { ...state, selectedTeacher: action.payload };
    case "SET_WORKING_GROUPS":
      return { ...state, workingGroups: action.payload };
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
