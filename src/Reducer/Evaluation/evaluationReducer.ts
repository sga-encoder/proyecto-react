import { Evaluation } from "../../models/Pages/Evaluation/Evaluation";
import { createBaseReducer, BaseState, BaseAction } from "../BaseReducer";
import { Subject } from "../../models/Pages/Academic/Subject";
import { Group } from "../../models/Pages/Academic/Group";
import { Semester } from "../../models/Pages/Academic/Semester";
import { Teacher } from "../../models/Pages/Management/Users/Teacher";
import { Rubric } from "../../models/Pages/Rubric/Rubric";

export type EvaluationFilterState = {
  search: string;
  status: string;
  [key: string]: any;
};

export type EvaluationState = BaseState<Evaluation, Partial<Evaluation>, EvaluationFilterState> & {
  subjects: Subject[];
  groups: Group[];
  semesters: Semester[];
  teachers: Teacher[];
  rubrics: Rubric[];
  selectedSubject: string;
  selectedGroup: string;
  loading: boolean;
};

export type EvaluationAction =
  | BaseAction<Evaluation, Partial<Evaluation>, EvaluationFilterState>
  | { type: "SET_DEPENDENCIES"; payload: { subjects: Subject[], groups: Group[], semesters: Semester[], teachers: Teacher[], rubrics: Rubric[] } }
  | { type: "SET_SELECTED_SUBJECT"; payload: string }
  | { type: "SET_SELECTED_GROUP"; payload: string };

export const initialFilters: EvaluationFilterState = {
  search: "",
  status: "",
};

const base = createBaseReducer<Evaluation, Partial<Evaluation>, EvaluationFilterState>(initialFilters);

export const initialEvaluationState: EvaluationState = {
  ...base.initialState,
  subjects: [],
  groups: [],
  semesters: [],
  teachers: [],
  rubrics: [],
  selectedSubject: "",
  selectedGroup: "",
  loading: true,
};

export const evaluationReducer = (
  state: EvaluationState,
  action: EvaluationAction
): EvaluationState => {
  const baseState = base.reducer(state, action as any);
  if (baseState !== state) {
    return baseState as EvaluationState;
  }

  switch (action.type) {
    case "SET_DEPENDENCIES":
      return { 
        ...state, 
        subjects: action.payload.subjects,
        groups: action.payload.groups,
        semesters: action.payload.semesters,
        teachers: action.payload.teachers,
        rubrics: action.payload.rubrics,
        loading: false,
      };
    case "SET_SELECTED_SUBJECT":
      return { ...state, selectedSubject: action.payload, selectedGroup: "" };
    case "SET_SELECTED_GROUP":
      return { ...state, selectedGroup: action.payload };
    default:
      return state;
  }
};
