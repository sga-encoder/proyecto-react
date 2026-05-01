import { Semester } from "../../models/Academic/Semester";

export type FilterState = {
    search: string;
    status: string;
};

export type SemesterState = {
    data: Semester[];
    filters: FilterState;
    createModal: {
        isOpen: boolean;
        selectedSemester: Semester | null;
    };
    statusModal: {
        isOpen: boolean;
        semester: Semester | null;
    };
    deleteModal: {
        isOpen: boolean;
        semester: Semester | null;
    };
};

export type SemesterAction =
    | { type: "SET_DATA"; payload: Semester[] }
    | { type: "SET_FILTER"; field: keyof FilterState; value: string }
    | { type: "RESET_FILTERS" }
    | { type: "OPEN_CREATE_MODAL"; payload?: Semester | null }
    | { type: "CLOSE_CREATE_MODAL" }
    | { type: "OPEN_STATUS_MODAL"; payload: Semester }
    | { type: "CLOSE_STATUS_MODAL" }
    | { type: "OPEN_DELETE_MODAL"; payload: Semester }
    | { type: "CLOSE_DELETE_MODAL" };

export const initialSemesterState: SemesterState = {
    data: [],
    filters: {
        search: "",
        status: "",
    },
    createModal: {
        isOpen: false,
        selectedSemester: null,
    },
    statusModal: {
        isOpen: false,
        semester: null,
    },
    deleteModal: {
        isOpen: false,
        semester: null,
    },
};

export function semesterReducer(state: SemesterState, action: SemesterAction): SemesterState {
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
                filters: initialSemesterState.filters,
            };

        case "OPEN_CREATE_MODAL":
            return {
                ...state,
                createModal: { isOpen: true, selectedSemester: action.payload ?? null },
            };

        case "CLOSE_CREATE_MODAL":
            return {
                ...state,
                createModal: { ...state.createModal, isOpen: false },
            };

        case "OPEN_STATUS_MODAL":
            return {
                ...state,
                statusModal: { isOpen: true, semester: action.payload },
            };

        case "CLOSE_STATUS_MODAL":
            return {
                ...state,
                statusModal: { ...state.statusModal, isOpen: false },
            };

        case "OPEN_DELETE_MODAL":
            return {
                ...state,
                deleteModal: { isOpen: true, semester: action.payload },
            };

        case "CLOSE_DELETE_MODAL":
            return {
                ...state,
                deleteModal: { ...state.deleteModal, isOpen: false },
            };

        default:
            return state;
    }
}