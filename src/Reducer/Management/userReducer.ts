import { Student, RegisterStudent } from "../../models/Users/Student";
import { Teacher, RegisterTeacher } from "../../models/Users/Teacher";

export type FilterState = {
  search: string;
  role: string;
  status: string;
};

export type UserState = {
  data: (Student | Teacher)[];
  filters: FilterState;
  createModal: {
    isOpen: boolean;
    selectedUser: RegisterStudent | RegisterTeacher | null;
  };
  statusModal: {
    isOpen: boolean;
    user: Student | Teacher | null;
  };
};

export type UserAction =
  | { type: "SET_DATA"; payload: (Student | Teacher)[] }
  | { type: "SET_FILTER"; field: keyof FilterState; value: string }
  | { type: "RESET_FILTERS" }
  | { type: "OPEN_CREATE_MODAL"; payload?: RegisterStudent | RegisterTeacher | null }
  | { type: "CLOSE_CREATE_MODAL" }
  | { type: "OPEN_STATUS_MODAL"; payload: Student | Teacher }
  | { type: "CLOSE_STATUS_MODAL" };

export const initialUserState: UserState = {
  data: [],
  filters: {
    search: "",
    role: "",
    status: "",
  },
  createModal: {
    isOpen: false,
    selectedUser: null,
  },
  statusModal: {
    isOpen: false,
    user: null,
  },
};

export function userReducer(state: UserState, action: UserAction): UserState {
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
        filters: initialUserState.filters,
      };
    
    case "OPEN_CREATE_MODAL":
      return {
        ...state,
        createModal: { isOpen: true, selectedUser: action.payload ?? null },
      };
    
    case "CLOSE_CREATE_MODAL":
      return {
        ...state,
        createModal: { ...state.createModal, isOpen: false },
      };
    
    case "OPEN_STATUS_MODAL":
      return {
        ...state,
        statusModal: { isOpen: true, user: action.payload },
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
