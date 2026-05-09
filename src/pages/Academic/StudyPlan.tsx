/* eslint-disable @typescript-eslint/no-explicit-any */
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import { useStudyPlanState } from "../../hooks/academic/StudyPlan/useStudyPlanState";
import { useStudyPlanActions } from "../../hooks/academic/StudyPlan/useStudyPlanActions";
import { useFilter } from "../../hooks/useFilter";
import { StudyPlanModals } from "../../components/academic/StudyPlan/StudyPlanModals";
import { StudyPlanFilters } from "../../components/academic/StudyPlan/StudyPlanFilters";
import { AvailableSubjects } from "../../components/academic/StudyPlan/AvailableSubjects";
import { CurrentPlanContent } from "../../components/academic/StudyPlan/CurrentPlanContent";
import { StudyPlanSummary } from "../../components/academic/StudyPlan/StudyPlanSummary";
import Surface from "../../components/ui/layout/Surface";
import Box from "../../components/ui/layout/Box";
import Flex from "../../components/ui/layout/Flex";
import { entityNameStudyPlan } from "../../constants/academic/studyPlanConfig";

export default function AcademicStudyPlan() {
    const { state, dispatch, selectors } = useStudyPlanState();
    const actions = useStudyPlanActions({ state, dispatch, selectors });
    const { handleFilteredData, handleSearch, handleFilterChange, handleClear } = useFilter({ dispatch });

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
        uniquePlanNames,
        dynamicYears,
        dynamicVersions,
        isCurrentPlanPublished,
        isPlanSelected,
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

    return (
        <Box>
            <PageMeta title={entityName} description={`Gestiona los ${entityName} de la institución`} />
            <PageBreadcrumb pageTitle={entityName} />

            <Surface variant="card">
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
                    onFilterChange={(name, value) => {
                        if (name === "career_id") handleCareerChange(value);
                        else if (name === "year") handleYearChange(value);
                        else if (name === "name_filter") handleNameFilterChange(value);
                        else if (name === "version") handleVersionChange(value);
                    }}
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
                {/* Panel de Información Condensada */}
                {isPlanSelected && (
                    <StudyPlanSummary
                        careerName={careers.find(c => c.id === selectedCareer)?.name || "No seleccionada"}
                        version={selectedVersion ? `${selectedVersion.major}.${selectedVersion.minor}` : "0.0"}
                        isPublished={isCurrentPlanPublished}
                        subjectsCount={workingPlanItems.length}
                        totalCredits={workingPlanItems.reduce((acc: number, item: any) => {
                            const subject = subjects.find(s => s.id === item.id);
                            return acc + (Number(subject?.credits) || 0);
                        }, 0)}
                        lastUpdated={currentSelectedPlanData?.updated_at 
                            ? new Date(currentSelectedPlanData.updated_at).toLocaleString('es-ES', {
                                day: '2-digit',
                                month: '2-digit',
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })
                            : null}
                    />
                )}
                <Box p={4} smP={6}>
                    {isPlanSelected && (
                        <Flex direction="col" gap={8} lgDirection="row" lgAlign="start">
                            <AvailableSubjects
                                subjectsAvailableToAdd={subjectsAvailableToAdd}
                                filteredData={filteredData}
                                filters={filters}
                                isPlanSelected={isPlanSelected}
                                subjectsInCurrentPlanIds={subjectsInCurrentPlanIds}
                                handleFilteredData={handleFilteredData}
                                handleSearch={handleSearch}
                                handleFilterChange={handleFilterChange}
                                handleClear={handleClear}
                                handleCreateStudyPlan={handleCreateStudyPlan}
                            />

                            <CurrentPlanContent
                                filterByName={filterByName}
                                selectedYear={selectedYear}
                                selectedVersion={selectedVersion}
                                workingPlanItems={workingPlanItems}
                                subjects={subjects}
                                onSearch={(term) => dispatch({ type: "SET_FILTER_BY_NAME", payload: term })}
                                onClear={() => dispatch({ type: "SET_FILTER_BY_NAME", payload: "" })}
                                handleCreateStudyPlan={() => handleCreateStudyPlan()}
                                handleEditStudyPlan={actions.handleEditStudyPlan}
                                handleRemoveItem={(plan: any) => {
                                    actions.handleRemoveItemFromPublishedPlan(plan);
                                }}
                            />
                        </Flex>
                    )}
                </Box>

                <StudyPlanModals
                    state={state}
                    dispatch={dispatch}
                    selectors={selectors}
                    actions={actions}
                />
            </Surface>
        </Box>
    );
}
