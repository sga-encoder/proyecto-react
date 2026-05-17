import { Scale } from "../../Pages/Rubric/Scale";
import { ScaleTemplate } from "../../../services/Rubric/ScaleService";

export interface CriterionScalesManagerProps {
    type: "custom" | "default";
}

export interface UseCriterionScalesManagerReturn {
    // Data
    scalesList: Scale[];
    templates: ScaleTemplate[];
    selectedTemplateId: string;
    // UI state
    loading: boolean;
    savingTemplate: boolean;
    feedbackMsg: string;
    isScaleModalOpen: boolean;
    editingScale: Scale | null;
    isNamingModalOpen: boolean;
    // Handlers
    handleTemplateChange: (templateId: string) => Promise<void>;
    handleSaveAsTemplate: () => void;
    handleConfirmSaveAsTemplate: (name: string) => Promise<void>;
    handleCancelNamingModal: () => void;
    handleAddScale: () => void;
    handleEditScale: (row: Scale) => void;
    handleDeleteScale: (row: Scale) => void;
    handleSaveScale: (scaleData: any) => Promise<void>;
    handleCloseScaleModal: () => void;
}

export interface CriterionScalesManagerState {
    templates: ScaleTemplate[];
    selectedTemplateId: string;
    loading: boolean;
    savingTemplate: boolean;
    feedbackMsg: string;
    isScaleModalOpen: boolean;
    editingScale: Scale | null;
    isNamingModalOpen: boolean;
}
