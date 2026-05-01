import { Career } from "../../models/Academic/Career";

export type FilterState = {
  search: string;
  status: string;
};

export type CareerState = {
  data: Career[];
  filters: FilterState;
  createModal: {
    isOpen: boolean;
    selectedCareer: Career | null;
  };
  statusModal: {
    isOpen: boolean;
    career: Career | null;
  };
};

export type CareerAction =
  | { type: "SET_DATA"; payload: Career[] }
  | { type: "SET_FILTER"; field: keyof FilterState; value: string }
  | { type: "RESET_FILTERS" }
  | { type: "OPEN_CREATE_MODAL"; payload?: Career | null }
  | { type: "CLOSE_CREATE_MODAL" }
  | { type: "OPEN_STATUS_MODAL"; payload: Career }
  | { type: "CLOSE_STATUS_MODAL" };

export const initialCareerState: CareerState = {
  data: [],
  filters: {
    search: "",
    status: "",
  },
  createModal: {
    isOpen: false,
    selectedCareer: null,
  },
  statusModal: {
    isOpen: false,
    career: null,
  },
};

export function careerReducer(state: CareerState, action: CareerAction): CareerState {
  switch (action.type) {
    case "SET_DATA":
      return { ...state, data: action.payload };
    
    case "SET_FILTER":
      return {
        ...state,
        filters: { ...state.filters, [action.field]: action.value },
      };
    
    case "RESET_FILTERS":
      return {
        ...state,
        filters: initialCareerState.filters,
      };
    
    case "OPEN_CREATE_MODAL":
      return {
        ...state,
        createModal: { isOpen: true, selectedCareer: action.payload ?? null },
      };
    
    case "CLOSE_CREATE_MODAL":
      return {
        ...state,
        createModal: { ...state.createModal, isOpen: false },
      };
    
    case "OPEN_STATUS_MODAL":
      return {
        ...state,
        statusModal: { isOpen: true, career: action.payload },
      };
    
    case "CLOSE_STATUS_MODAL":
      return {
        ...state,
        statusModal: { ...state.statusModal, isOpen: false },
      };
    
    default:
      return state;
  }
}