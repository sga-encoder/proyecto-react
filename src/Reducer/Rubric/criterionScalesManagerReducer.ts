import { Scale } from "../../models/Pages/Rubric/Scale";
import { ScaleTemplate } from "../../services/Rubric/ScaleService";
import { CriterionScalesManagerState } from "../../models/Pages/Rubric/CriterionScalesManager";

// ── State ─────────────────────────────────────────────────────────────────────

export const initialCriterionScalesManagerState: CriterionScalesManagerState = {
    templates: [],
    selectedTemplateId: "",
    loading: false,
    savingTemplate: false,
    feedbackMsg: "",
    isScaleModalOpen: false,
    editingScale: null,
    isNamingModalOpen: false,
};

// ── Actions ───────────────────────────────────────────────────────────────────

export type CriterionScalesManagerAction =
    | { type: "SET_LOADING"; payload: boolean }
    | { type: "SET_TEMPLATES"; payload: ScaleTemplate[] }
    | { type: "ADD_TEMPLATE"; payload: ScaleTemplate }
    | { type: "SET_SELECTED_TEMPLATE"; payload: string }
    | { type: "SET_SAVING_TEMPLATE"; payload: boolean }
    | { type: "SET_FEEDBACK"; payload: string }
    | { type: "OPEN_SCALE_MODAL"; payload?: Scale | null }
    | { type: "CLOSE_SCALE_MODAL" }
    | { type: "OPEN_NAMING_MODAL" }
    | { type: "CLOSE_NAMING_MODAL" };

// ── Reducer ───────────────────────────────────────────────────────────────────

export function criterionScalesManagerReducer(
    state: CriterionScalesManagerState,
    action: CriterionScalesManagerAction
): CriterionScalesManagerState {
    switch (action.type) {
        case "SET_LOADING":
            return { ...state, loading: action.payload };
        case "SET_TEMPLATES":
            return { ...state, templates: action.payload };
        case "ADD_TEMPLATE":
            return { ...state, templates: [...state.templates, action.payload] };
        case "SET_SELECTED_TEMPLATE":
            return { ...state, selectedTemplateId: action.payload };
        case "SET_SAVING_TEMPLATE":
            return { ...state, savingTemplate: action.payload };
        case "SET_FEEDBACK":
            return { ...state, feedbackMsg: action.payload };
        case "OPEN_SCALE_MODAL":
            return { ...state, isScaleModalOpen: true, editingScale: action.payload ?? null };
        case "CLOSE_SCALE_MODAL":
            return { ...state, isScaleModalOpen: false, editingScale: null };
        case "OPEN_NAMING_MODAL":
            return { ...state, isNamingModalOpen: true };
        case "CLOSE_NAMING_MODAL":
            return { ...state, isNamingModalOpen: false };
        default:
            return state;
    }
}
