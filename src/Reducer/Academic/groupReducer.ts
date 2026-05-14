import { Group } from "../../models/Pages/Academic/Group";
import { createBaseReducer, BaseState, BaseAction } from "../BaseReducer";
import { Teacher } from "../../models/Pages/Management/Users/Teacher";
import { Subject } from "../../models/Pages/Academic/Subject";
import { Semester } from "../../models/Pages/Academic/Semester";

export type GroupFilterState = {
  search: string;
  status: string;
};

export type GroupState = BaseState<Group, Group, GroupFilterState>& {
  teachers: Teacher[];
  subjects: Subject[];
  semesters: Semester[];
};
export type GroupAction = 
  BaseAction<Group, Group, GroupFilterState>|
  { type: "SET_TEACHERS"; payload: Teacher[] }|
  { type: "SET_SUBJECTS"; payload: Subject[] }|
  { type: "SET_SEMESTERS"; payload: Semester[] };

export const initialFilters: GroupFilterState = {
  search: "",
  status: "",
};

const { initialState:baseInitialState, reducer: baseReducer } = createBaseReducer<Group, Group, GroupFilterState>(initialFilters);

export const initialGroupState: GroupState = {
  ...baseInitialState,
  teachers: [],
  subjects: [],
  semesters: [],
};


export const groupReducer = (state: GroupState, action: GroupAction): GroupState => {
  switch (action.type) {
    case "SET_TEACHERS":
      return { ...state, teachers: action.payload };
    case "SET_SUBJECTS":
      return { ...state, subjects: action.payload };
    case "SET_SEMESTERS":
      return { ...state, semesters: action.payload };
    default:
      return baseReducer(state, action as any) as GroupState;
      
  }
};
