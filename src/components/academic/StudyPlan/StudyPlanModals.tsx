/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import CreateUpdateStudyPlanModal from "../../../components/modal/academic/studyPlan/CreateUpdateStudyPlanModal";
import RenameStudyPlanModal from "../../../components/modal/academic/studyPlan/RenameStudyPlanModal";
import CreateNewStudyPlanModal from "../../../components/modal/academic/studyPlan/CreateNewStudyPlanModal";
import PublishStudyPlanModal from "../../../components/modal/academic/studyPlan/PublishStudyPlanModal";
import ActionModal from "../../../components/modal/ActionModal";
import { TrashBinIcon } from "../../../icons";

interface StudyPlanModalsProps {
    state: any;
    dispatch: React.Dispatch<any>;
    selectors: any;
    actions: any;
}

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
        selectedSubjectForPlan,
        selectedStudyPlanForEdit,
        selectedCareer,
        selectedYear,
        filterByName,
        selectedVersion,
        workingPlanItems,
        data: subjects,
        years,
        createModal: { isOpen: isModalOpen },
        deleteModal: { isOpen: isDeleteModalOpen, item: itemToDelete }
    } = state;

    // Garantizar que isPublishedPlanWarningOpen es un booleano válido
    const isPublishedPlanWarningOpen = Boolean(rawIsPublishedPlanWarningOpen);

    const { isCurrentPlanPublished } = selectors;
    const { handleCareerChange, handleConfirmPublishedPlanWarning } = actions;


    return (
        <>
            <CreateUpdateStudyPlanModal
                isOpen={isModalOpen}
                onClose={() => {
                    dispatch({ type: "CLOSE_CREATE_MODAL" });
                    dispatch({ type: "SET_SELECTED_SUBJECT", payload: null });
                    dispatch({ type: "SET_SELECTED_STUDY_PLAN", payload: null });
                }}
                onSuccess={() => {
                    dispatch({ type: "CLOSE_CREATE_MODAL" });
                    dispatch({ type: "SET_SELECTED_SUBJECT", payload: null });
                    dispatch({ type: "SET_SELECTED_STUDY_PLAN", payload: null });
                    dispatch({ type: "SET_HAS_UNSAVED_CHANGES", payload: true });
                }}
                onFormSubmit={(values: any) => {
                    if (selectedStudyPlanForEdit) {
                        const updatedItems = workingPlanItems.map((item: any) => 
                            item.id === selectedStudyPlanForEdit.id ? { ...item, ...values } : item
                        );
                        dispatch({ type: "SET_WORKING_ITEMS", payload: updatedItems });
                        dispatch({ type: "SET_HAS_UNSAVED_CHANGES", payload: true });
                    } else {
                        const newItem = {
                            id: values.id,
                            suggested_semester: values.suggested_semester
                        };
                        dispatch({ type: "ADD_WORKING_ITEM", payload: newItem });
                    }
                    dispatch({ type: "CLOSE_CREATE_MODAL" });
                }}
                data={selectedStudyPlanForEdit || undefined}
                subjects={(() => {
                    // Solo mostramos las que no están agregadas, pero incluimos la que estamos editando si existe
                    const available = selectors.subjectsAvailableToAdd || [];
                    if (selectedStudyPlanForEdit) {
                        const currentSubject = subjects.find((s: any) => s.id === selectedStudyPlanForEdit.id);
                        if (currentSubject && !available.some((s: any) => s.id === currentSubject.id)) {
                            return [currentSubject, ...available];
                        }
                    }
                    return available;
                })()}
                selectedSubject={selectedSubjectForPlan || undefined}
                planName={filterByName}
                year={selectedYear || new Date().getFullYear()}
                careerId={selectedCareer}
            />

            <RenameStudyPlanModal
                isOpen={isRenamingModalOpen}
                onClose={() => dispatch({ type: "TOGGLE_RENAMING_MODAL", payload: false })}
                onSuccess={() => {
                    dispatch({ type: "TOGGLE_RENAMING_MODAL", payload: false });
                    handleCareerChange(selectedCareer, true);
                }}
                careerId={selectedCareer}
                currentName={filterByName}
            />

            <CreateNewStudyPlanModal
                isOpen={isCreatePlanModalOpen}
                onClose={() => dispatch({ type: "TOGGLE_CREATE_PLAN_MODAL", payload: false })}
                onSubmit={(name, year) => {
                    dispatch({ type: "SET_FILTER_BY_NAME", payload: name });
                    dispatch({ type: "SET_SELECTED_YEAR", payload: year });
                    dispatch({ type: "SET_SELECTED_VERSION", payload: { major: 0, minor: 0 } });
                    dispatch({ type: "SET_WORKING_ITEMS", payload: [] });
                    dispatch({ type: "SET_HAS_UNSAVED_CHANGES", payload: false });
                    dispatch({ type: "TOGGLE_CREATE_PLAN_MODAL", payload: false });
                }}
            />

            <PublishStudyPlanModal
                isOpen={isPublishModalOpen}
                onClose={() => dispatch({ type: "TOGGLE_PUBLISH_MODAL", payload: false })}
                onSuccess={() => {
                    dispatch({ type: "TOGGLE_PUBLISH_MODAL", payload: false });
                    handleCareerChange(selectedCareer, true);
                }}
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
                icon={
                    <svg className="w-10 h-10 text-yellow-600 dark:text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4v2m0 0v.01M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
                    </svg>
                }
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
                icon={<TrashBinIcon className="w-10 h-10 text-red-500" />}
            />
        </>
    );
};
