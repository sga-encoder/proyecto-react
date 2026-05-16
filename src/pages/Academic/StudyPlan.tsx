/* eslint-disable @typescript-eslint/no-explicit-any */
import { useStudyPlanState } from "../../hooks/academic/StudyPlan/useStudyPlanState";
import { useStudyPlanActions } from "../../hooks/academic/StudyPlan/useStudyPlanActions";
import { StudyPlanModals } from "../../components/academic/StudyPlan/StudyPlanModals";
import { StudyPlanFilters } from "../../components/academic/StudyPlan/StudyPlanFilters";
import { AvailableSubjects } from "../../components/academic/StudyPlan/AvailableSubjects";
import { CurrentPlanContent } from "../../components/academic/StudyPlan/CurrentPlanContent";
import AssignmentPageLayout from "../../components/layout/AssignmentPageLayout";
import AssignmentSummary from "../../components/layout/AssignmentSummary";
import { entityNameStudyPlan } from "../../constants/academic/studyPlanConfig";
import { useAssignmentLayout } from "../../hooks/useAssignmentLayout";

export default function AcademicStudyPlan() {
    const { state, dispatch, selectors } = useStudyPlanState();
    const actions = useStudyPlanActions({ state, dispatch, selectors });

    const entityName = entityNameStudyPlan;

    const {
        careers,
        data: subjects,
        selectedCareer,
        selectedYear,
        filterByName,
        selectedVersion,
        hasUnsavedChanges,
        workingPlanItems,
        filteredData,
        filters,
    } = state;

    const { 
        isSelected: isPlanSelected, 
        filterHandlers, 
        handleMainFilterChange 
    } = useAssignmentLayout({
        entities: careers,
        selectedId: selectedCareer,
        workingItems: workingPlanItems || [],
        dispatch
    });

    const {
        uniquePlanNames,
        dynamicYears,
        dynamicVersions,
        isCurrentPlanPublished,
        currentSelectedPlanData,
        subjectsInCurrentPlanIds,
        subjectsAvailableToAdd
    } = selectors;

    const {
        handleCareerChange,
        handleNameFilterChange,
        handleYearChange,
        handleVersionChange,
        handleCreateStudyPlan,
        handleSaveDraft
    } = actions;

    const onMainFilterChange = handleMainFilterChange({
        career_id: handleCareerChange,
        year: handleYearChange,
        name_filter: handleNameFilterChange,
        version: handleVersionChange,
    });

    const formattedDate = currentSelectedPlanData?.updated_at 
        ? new Date(currentSelectedPlanData.updated_at).toLocaleString('es-ES', {
            day: '2-digit', month: '2-digit', year: 'numeric',
            hour: '2-digit', minute: '2-digit'
          })
        : "Sin guardar";

    const totalCreditsComputed = Array.isArray(workingPlanItems) ? workingPlanItems.reduce((acc: number, item: any) => {
        const subject = subjects.find(s => s.id === item.id);
        return acc + (Number(subject?.credits) || 0);
    }, 0) : 0;

    return (
        <AssignmentPageLayout
            title={entityName}
            description={`Gestiona los ${entityName} de la institución`}
            breadcrumb={entityName}
            isEntitySelected={isPlanSelected}
            filtersSlot={
                <StudyPlanFilters
                    careers={careers}
                    uniquePlanNames={uniquePlanNames}
                    dynamicYears={dynamicYears}
                    dynamicVersions={dynamicVersions}
                    selectedCareer={selectedCareer}
                    selectedYear={selectedYear}
                    filterByName={filterByName}
                    selectedVersion={selectedVersion}
                    hasUnsavedChanges={hasUnsavedChanges}
                    isCurrentPlanPublished={isCurrentPlanPublished}
                    onFilterChange={onMainFilterChange}
                    onSaveDraft={handleSaveDraft}
                    onRename={() => {
                        dispatch({ type: "TOGGLE_RENAMING_MODAL", payload: true });
                    }}
                    onCreatePlan={() => {
                        dispatch({ type: "TOGGLE_CREATE_PLAN_MODAL", payload: true });
                    }}
                    onPublish={() => {
                        dispatch({ type: "TOGGLE_PUBLISH_MODAL", payload: true });
                    }}
                />
            }
            summarySlot={
                <AssignmentSummary
                    stats={[
                        { label: "Carrera", value: careers.find(c => c.id === selectedCareer)?.name || "No seleccionada", hideOnMobile: true },
                        { label: "Versión", value: selectedVersion ? `${selectedVersion.major}.${selectedVersion.minor}` : "0.0" },
                        { label: "Estado", value: isCurrentPlanPublished ? "PUBLICADO" : "BORRADOR", type: "badge", variant: isCurrentPlanPublished ? "success" : "warning" },
                        { label: "Asignaturas", value: workingPlanItems?.length || 0, type: "stat", variant: "blue" },
                        { label: "Total Créditos", value: totalCreditsComputed, type: "stat", variant: "emerald" },
                        { label: "Última Actualización", value: formattedDate, hideOnMobile: true }
                    ]}
                />
            }
            availableSlot={
                <AvailableSubjects
                    subjectsAvailableToAdd={subjectsAvailableToAdd}
                    filteredData={filteredData}
                    filters={filters}
                    isPlanSelected={isPlanSelected}
                    subjectsInCurrentPlanIds={subjectsInCurrentPlanIds}
                    {...filterHandlers}
                    handleCreateStudyPlan={handleCreateStudyPlan}
                />
            }
            currentSlot={
                <CurrentPlanContent
                    filterByName={filterByName}
                    selectedYear={selectedYear}
                    selectedVersion={selectedVersion}
                    workingPlanItems={workingPlanItems}
                    onSearch={(term) => dispatch({ type: "SET_FILTER", field: "search", value: term })}
                    onClear={() => dispatch({ type: "RESET_FILTERS" })}
                    handleRemoveItem={(plan: any) => {
                        actions.handleRemoveItemFromPublishedPlan(plan);
                    }}
                />
            }
            modalsSlot={
                <StudyPlanModals
                    state={state}
                    dispatch={dispatch}
                    selectors={selectors}
                    actions={actions}
                />
            }
        />
    );
}
