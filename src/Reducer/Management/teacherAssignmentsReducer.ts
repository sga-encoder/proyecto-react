import { Group } from "../../models/Pages/Academic/Group";
import { Teacher } from "../../models/Pages/Management/Users/Teacher";
import { BaseState, BaseAction, createBaseReducer } from "../BaseReducer";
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

const base = createBaseReducer<Group, Group, TeacherAssignmentsFilterState>({ search: "", status: "" });

export const initialTeacherAssignmentsState: TeacherAssignmentsState = {
  ...base.initialState,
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
  const baseState = base.reducer(state, action as any);
  if (baseState !== state) {
    return baseState as TeacherAssignmentsState;
  }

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
    default:
      return state;
  }
};
