import { StudyPlan } from "../../models/Academic/StudyPlan";
import { Career } from "../../models/Academic/Career";
import { Subject } from "../../models/Academic/Subject";
import { BaseState, BaseAction } from "../BaseReducer";
import { LocalStorageProvider } from "../../storage/LocalStorageProvider";


export type StudyPlanFilterState = {
  search: string;
  status: string;
};

export type StudyPlanState = BaseState<Subject, Subject, StudyPlanFilterState> & {
  careers: Career[];
  studyPlans: StudyPlan[];
  filteredStudyPlans: StudyPlan[];
  years: number[];

  // Filtros seleccionados
  selectedCareer: string;
  selectedYear: number | null;
  filterByName: string;
  selectedVersion: { major: number; minor: number } | null;

  // Estado para el borrador local
  hasUnsavedChanges: boolean;
  workingPlanItems: StudyPlan['subject'];

  // Estados de los modales adicionales
  isRenamingModalOpen: boolean;
  isCreatePlanModalOpen: boolean;
  isPublishModalOpen: boolean;
  isPublishedPlanWarningOpen: boolean;

  // Estados para selección de ítems en modales
  selectedSubjectForPlan: Subject | null;
  selectedStudyPlanForEdit: StudyPlan['subject'][number] | null;
};

export type StudyPlanAction =
  | BaseAction<Subject, Subject, StudyPlanFilterState>
  | { type: "SET_CAREERS"; payload: Career[] }
  | { type: "SET_STUDY_PLANS"; payload: StudyPlan[] }
  | { type: "SET_YEARS"; payload: number[] }
  | { type: "SET_SELECTED_CAREER"; payload: string }
  | { type: "SET_SELECTED_YEAR"; payload: number | null }
  | { type: "SET_FILTER_BY_NAME"; payload: string }
  | { type: "SET_SELECTED_VERSION"; payload: { major: number; minor: number } | null }
  | { type: "TOGGLE_RENAMING_MODAL"; payload: boolean }
  | { type: "TOGGLE_CREATE_PLAN_MODAL"; payload: boolean }
  | { type: "TOGGLE_PUBLISH_MODAL"; payload: boolean }
  | { type: "SET_SELECTED_SUBJECT"; payload: Subject | null }
  | { type: "SET_SELECTED_STUDY_PLAN"; payload: StudyPlan['subject'][number] | null }
  | { type: "SET_WORKING_ITEMS"; payload: StudyPlan['subject'] }
  | { type: "ADD_WORKING_ITEM"; payload: StudyPlan['subject'][number] }
  | { type: "REMOVE_WORKING_ITEM"; payload: string } // ID de asignatura
  | { type: "SET_HAS_UNSAVED_CHANGES"; payload: boolean }
  | { type: "TOGGLE_PUBLISHED_PLAN_WARNING"; payload: boolean }
  | { type: "APPLY_FILTERS" };


const storageProvider = new LocalStorageProvider();

const getInitialComplexValue = <T>(key: string, defaultValue: T): T => {
  try {
    const item = storageProvider.getItem(key);
    if (!item) return defaultValue;
    const parsed = JSON.parse(item);
    return parsed !== null && parsed !== undefined ? parsed : defaultValue;
  } catch (error) {
    console.warn(`Error parsing localStorage item "${key}":`, error);
    return defaultValue;
  }
};

export const initialStudyPlanState: StudyPlanState = {
  data: [],
  filteredData: [],
  filters: {
    search: "",
    status: "",
  },
  createModal: { isOpen: false, selectedItem: null },
  statusModal: { isOpen: false, item: null },
  deleteModal: { isOpen: false, item: null },
  careers: [],
  studyPlans: [],
  filteredStudyPlans: [],
  years: [],
  selectedCareer: getInitialComplexValue("study_plan_career", ""),
  selectedYear: getInitialComplexValue("study_plan_year", null),
  filterByName: getInitialComplexValue("study_plan_name_filter", ""),
  selectedVersion: getInitialComplexValue("study_plan_version", null),
  hasUnsavedChanges: getInitialComplexValue("study_plan_has_changes", false),
  workingPlanItems: Array.isArray(getInitialComplexValue("study_plan_working_items", [])) 
    ? getInitialComplexValue("study_plan_working_items", []) 
    : [],
  isRenamingModalOpen: false,
  isCreatePlanModalOpen: false,
  isPublishModalOpen: false,
  isPublishedPlanWarningOpen: false,
  selectedSubjectForPlan: null,
  selectedStudyPlanForEdit: null,
};

const getFilteredStudyPlans = (state: StudyPlanState): StudyPlan[] => {
  let filtered = state.studyPlans;

  if (state.selectedYear !== null) {
    filtered = filtered.filter(plan =>
      plan.year === state.selectedYear
    );
  }

  if (state.filterByName && state.filterByName.trim()) {
    const searchLower = state.filterByName.trim().toLowerCase();
    filtered = filtered.filter(plan => 
        plan.name.toLowerCase() === searchLower
    );
  }

  if (state.selectedVersion) {
    filtered = filtered.filter(plan => 
        plan.version.major === state.selectedVersion?.major && 
        plan.version.minor === state.selectedVersion?.minor
    );
  }

  return filtered;
};

export const studyPlanReducer = (state: StudyPlanState, action: StudyPlanAction): StudyPlanState => {
  let newState = state;

  switch (action.type) {
    case "SET_DATA":
      newState = { ...state, data: action.payload };
      break;
    case "SET_FILTERED_DATA":
      newState = { ...state, filteredData: action.payload };
      break;
    case "SET_FILTER":
      newState = {
        ...state,
        filters: { ...state.filters, [action.field]: action.value },
      };
      break;
    case "SET_CAREERS":
      newState = { ...state, careers: action.payload };
      break;
    case "SET_STUDY_PLANS": {
      const data = action.payload;
        const uniqueYears = Array.from(
          new Set(data.map((plan) => plan.year))
        ).sort((a, b) => b - a);

      newState = { ...state, studyPlans: data, years: uniqueYears };
      break;
    }
    case "SET_YEARS":
      newState = { ...state, years: action.payload };
      break;

    case "SET_SELECTED_CAREER":
      newState = { ...state, selectedCareer: action.payload };
      break;
    case "SET_SELECTED_YEAR":
      newState = { ...state, selectedYear: action.payload };
      break;
    case "SET_FILTER_BY_NAME":
      newState = { ...state, filterByName: action.payload };
      break;
    case "SET_SELECTED_VERSION":
      newState = { ...state, selectedVersion: action.payload };
      break;

    case "TOGGLE_RENAMING_MODAL":
      newState = { ...state, isRenamingModalOpen: action.payload };
      break;
    case "TOGGLE_CREATE_PLAN_MODAL":
      newState = { ...state, isCreatePlanModalOpen: action.payload };
      break;
    case "TOGGLE_PUBLISHED_PLAN_WARNING":
      newState = { ...state, isPublishedPlanWarningOpen: action.payload };
      break;
    case "TOGGLE_PUBLISH_MODAL":
      newState = { ...state, isPublishModalOpen: action.payload };
      break;

    case "SET_SELECTED_SUBJECT":
      newState = { ...state, selectedSubjectForPlan: action.payload };
      break;
    case "SET_SELECTED_STUDY_PLAN":
      newState = { ...state, selectedStudyPlanForEdit: action.payload };
      break;

    case "SET_WORKING_ITEMS":
      newState = { ...state, workingPlanItems: action.payload, hasUnsavedChanges: false };
      break;
    case "ADD_WORKING_ITEM":
      newState = {
        ...state,
        workingPlanItems: [...state.workingPlanItems, action.payload],
        hasUnsavedChanges: true
      };
      break;
    case "REMOVE_WORKING_ITEM":
      newState = {
        ...state,
        workingPlanItems: state.workingPlanItems.filter(item => item.id !== action.payload),
        hasUnsavedChanges: true
      };
      break;
    case "OPEN_DELETE_MODAL":
      newState = { ...state, deleteModal: { isOpen: true, item: action.payload } };
      break;
    case "CLOSE_DELETE_MODAL":
      newState = { ...state, deleteModal: { ...state.deleteModal, isOpen: false } };
      break;
    case "OPEN_CREATE_MODAL":
      newState = { ...state, createModal: { isOpen: true, selectedItem: action.payload ?? null } };
      break;
    case "CLOSE_CREATE_MODAL":
      newState = { ...state, createModal: { ...state.createModal, isOpen: false } };
      break;
    case "SET_HAS_UNSAVED_CHANGES":
      newState = { ...state, hasUnsavedChanges: action.payload };
      break;

    default:
      return state;
  }

  if (
    newState.studyPlans !== state.studyPlans ||
    newState.selectedCareer !== state.selectedCareer ||
    newState.selectedYear !== state.selectedYear ||
    newState.filterByName !== state.filterByName ||
    newState.selectedVersion !== state.selectedVersion ||
    newState.data !== state.data
  ) {
    return {
      ...newState,
      filteredStudyPlans: getFilteredStudyPlans(newState)
    };
  }

  return newState;
};