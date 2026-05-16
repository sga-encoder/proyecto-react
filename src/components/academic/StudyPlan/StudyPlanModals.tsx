/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import RenameStudyPlanModal from "../../../components/modal/academic/studyPlan/RenameStudyPlanModal";
import CreateNewStudyPlanModal from "../../../components/modal/academic/studyPlan/CreateNewStudyPlanModal";
import PublishStudyPlanModal from "../../../components/modal/academic/studyPlan/PublishStudyPlanModal";
import { StudyPlanModalsProps } from "../../../models/Components/academic/studyPlan/StudyPlanModals.ts";
import { 
    getCrudModalIconStudyPlanPublish,
    getCrudModalIconStudyPlanDelete, 
} from "../../../constants/academic/studyPlanConfig";


import AssignmentModalsContainer from "../../../components/layout/AssignmentModalsContainer";

export const StudyPlanModals: React.FC<StudyPlanModalsProps> = ({
    state,
    dispatch,
    selectors,
    actions
}) => {
    const {
        isRenamingModalOpen,
        isCreatePlanModalOpen,
        isPublishModalOpen,
        isPublishedPlanWarningOpen: rawIsPublishedPlanWarningOpen,
        selectedCareer,
        selectedYear,
        filterByName,
        selectedVersion,
        data: subjects,
        years,
        deleteModal: { isOpen: isDeleteModalOpen, item: itemToDelete }
    } = state;

    // Garantizar que isPublishedPlanWarningOpen es un booleano válido
    const isPublishedPlanWarningOpen = Boolean(rawIsPublishedPlanWarningOpen);

    const { isCurrentPlanPublished } = selectors;
    const { handleConfirmPublishedPlanWarning } = actions;

    return (
        <AssignmentModalsContainer
            deleteConfig={{
                isOpen: isDeleteModalOpen,
                item: itemToDelete,
                title: "Quitar Asignatura",
                question: "¿Estás seguro de quitar esta asignatura?",
                getDescription: (item) => `Se eliminará "${subjects.find((s: any) => s.id === item?.id)?.name || 'la asignatura'}" de la mesa de trabajo actual. Deberás guardar el borrador para confirmar los cambios.`,
                confirmLabel: "Quitar",
                icon: getCrudModalIconStudyPlanDelete(),
                onConfirm: (item) => {
                    if (item) {
                        dispatch({ type: "REMOVE_WORKING_ITEM", payload: item.id });
                    }
                    dispatch({ type: "CLOSE_DELETE_MODAL" });
                }
            }}
            onCloseDelete={() => dispatch({ type: "CLOSE_DELETE_MODAL" })}
            
            statusConfig={{
                isOpen: isPublishedPlanWarningOpen,
                title: "Plan Publicado",
                question: "Plan Publicado",
                description: "Este plan está publicado. Para realizar cambios, se creará automáticamente una versión borrador. Los cambios se guardarán en la nueva versión sin afectar la publicada.",
                confirmLabel: "Continuar y Crear Borrador",
                icon: getCrudModalIconStudyPlanPublish(),
                onConfirm: () => handleConfirmPublishedPlanWarning()
            }}
            onCloseStatus={() => dispatch({ type: "TOGGLE_PUBLISHED_PLAN_WARNING", payload: false })}
        >
            <RenameStudyPlanModal
                isOpen={isRenamingModalOpen}
                onClose={() => dispatch({ type: "TOGGLE_RENAMING_MODAL", payload: false })}
                onSuccess={actions.handleRenamePlan}
                careerId={selectedCareer}
                currentPlanName={filterByName}
            />

            <CreateNewStudyPlanModal
                isOpen={isCreatePlanModalOpen}
                onClose={() => dispatch({ type: "TOGGLE_CREATE_PLAN_MODAL", payload: false })}
                onSubmit={actions.handleCreateNewPlan}
            />

            <PublishStudyPlanModal
                isOpen={isPublishModalOpen}
                onClose={() => dispatch({ type: "TOGGLE_PUBLISH_MODAL", payload: false })}
                onSuccess={actions.handlePublishPlan}
                careerId={selectedCareer}
                currentPlanName={filterByName}
                isPublished={isCurrentPlanPublished}
                years={years}
                selectedYear={selectedYear}
                selectedVersion={selectedVersion}
            />
        </AssignmentModalsContainer>
    );
};
