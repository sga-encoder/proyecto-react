import { Enrollment } from "../../models/Pages/Management/Enrollments";
import { Group } from "../../models/Pages/Academic/Group";
import { Student } from "../../models/Pages/Management/Users/Student";
import { BaseState, BaseAction, createBaseReducer } from "../BaseReducer";
import { Subject } from "../../models/Pages/Academic/Subject";
import { StudyPlanItem } from "../../models/Pages/Academic/StudyPlan";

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
  selectedCareerId: string;
  workingEnrollments: Enrollment[];
  studyPlans: StudyPlanItem[];
  planSubjectsMapping: { planId: string, planName: string, careerId: string, careerName: string, subjects: string[] }[];
};

export type EnrollmentsAction =
  | BaseAction<Group, Group, EnrollmentsFilterState>
  | { type: "SET_STUDENTS"; payload: Student[] }
  | { type: "SET_GROUPS"; payload: Group[] }
  | { type: "SET_SUBJECTS"; payload: Subject[] }
  | { type: "SET_SELECTED_STUDENT"; payload: string }
  | { type: "SET_SELECTED_CAREER"; payload: string }
  | { type: "SET_WORKING_ENROLLMENTS"; payload: Enrollment[] }
  | { type: "SET_STUDY_PLANS"; payload: StudyPlanItem[] }
  | { type: "SET_PLAN_SUBJECTS_MAPPING"; payload: { planId: string, planName: string, careerId: string, careerName: string, subjects: string[] }[] };

const base = createBaseReducer<Group, Group, EnrollmentsFilterState>({ search: "", status: "" });

export const initialEnrollmentsState: EnrollmentsState = {
  ...base.initialState,
  students: [],
  groups: [],
  subjects: [],
  enrollments: [],
  selectedStudent: "",
  selectedCareerId: "",
  workingEnrollments: [],
  studyPlans: [],
  planSubjectsMapping: [],
};

export const enrollmentsReducer = (state: EnrollmentsState, action: EnrollmentsAction): EnrollmentsState => {
  // 1. Delegar al BaseReducer las acciones estándar (SET_FILTER, RESET_FILTERS, SET_FILTERED_DATA, modales CRUD, etc.)
  const baseState = base.reducer(state, action as any);
  if (baseState !== state) {
    return baseState as EnrollmentsState;
  }

  // 2. Manejar acciones específicas del dominio
  switch (action.type) {
    case "SET_STUDENTS":
      return { ...state, students: action.payload };
    case "SET_GROUPS":
      return { ...state, groups: action.payload, data: action.payload };
    case "SET_SUBJECTS":
      return { ...state, subjects: action.payload };
    case "SET_SELECTED_STUDENT":
      return { ...state, selectedStudent: action.payload };
    case "SET_SELECTED_CAREER":
      return { ...state, selectedCareerId: action.payload };
    case "SET_WORKING_ENROLLMENTS":
      return { ...state, workingEnrollments: action.payload };
    case "SET_STUDY_PLANS":
      return { ...state, studyPlans: action.payload };
    case "SET_PLAN_SUBJECTS_MAPPING":
      return { ...state, planSubjectsMapping: action.payload };
    default:
      return state;
  }
};
