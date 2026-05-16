/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import RenameStudyPlanModal from "../../../components/modal/academic/studyPlan/RenameStudyPlanModal";
import CreateNewStudyPlanModal from "../../../components/modal/academic/studyPlan/CreateNewStudyPlanModal";
import PublishStudyPlanModal from "../../../components/modal/academic/studyPlan/PublishStudyPlanModal";
import ActionModal from "../../../components/modal/ActionModal";
import { StudyPlanModalsProps } from "../../../models/Components/academic/studyPlan/StudyPlanModals.ts";
import { 
    getCrudModalIconStudyPlanPublish,
    getCrudModalIconStudyPlanDelete, 
} from "../../../constants/academic/studyPlanConfig";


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
        <>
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

            <ActionModal
                isOpen={isPublishedPlanWarningOpen}
                onClose={() => dispatch({ type: "TOGGLE_PUBLISHED_PLAN_WARNING", payload: false })}
                onConfirm={() => handleConfirmPublishedPlanWarning()}
                title="Plan Publicado"
                question="Plan Publicado"
                description="Este plan está publicado. Para realizar cambios, se creará automáticamente una versión borrador. Los cambios se guardarán en la nueva versión sin afectar la publicada."
                confirmLabel="Continuar y Crear Borrador"
                variant="warning"
                icon={getCrudModalIconStudyPlanPublish()}
            />

            <ActionModal
                isOpen={isDeleteModalOpen}
                onClose={() => dispatch({ type: "CLOSE_DELETE_MODAL" })}
                onConfirm={() => {
                    if (itemToDelete) {
                        dispatch({ type: "REMOVE_WORKING_ITEM", payload: itemToDelete.id });
                    }
                    dispatch({ type: "CLOSE_DELETE_MODAL" });
                }}
                title="Quitar Asignatura"
                question="¿Estás seguro de quitar esta asignatura?"
                description={`Se eliminará "${subjects.find((s: any) => s.id === itemToDelete?.id)?.name || 'la asignatura'}" de la mesa de trabajo actual. Deberás guardar el borrador para confirmar los cambios.`}
                confirmLabel="Quitar"
                variant="danger"
                icon={getCrudModalIconStudyPlanDelete()}
            />
        </>
    );
};
