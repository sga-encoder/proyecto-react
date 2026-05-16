import AssignmentPageLayout from "../../components/layout/AssignmentPageLayout";
import AssignmentSummary from "../../components/layout/AssignmentSummary";
import { useTeacherAssignmentsState } from "../../hooks/management/TeacherAssignments/useTeacherAssignmentsState";
import { useTeacherAssignmentsActions } from "../../hooks/management/TeacherAssignments/useTeacherAssignmentsActions";
import { TeacherAssignmentsFilters } from "../../components/management/TeacherAssignments/TeacherAssignmentsFilters";
import { AvailableGroups } from "../../components/management/TeacherAssignments/AvailableGroups";
import { AssignedGroups } from "../../components/management/TeacherAssignments/AssignedGroups";
import { entityNameTeacherAssignments } from "../../constants/management/teacherAssignmentsConfig";
import { useAssignmentLayout } from "../../hooks/useAssignmentLayout";

export default function TeacherAssignments() {
    const { state, dispatch, selectors } = useTeacherAssignmentsState();
    const actions = useTeacherAssignmentsActions({ state, dispatch, selectors });

    const { 
        isSelected, 
        selectedEntity: selectedTeacherData, 
        displayName: teacherName,
        filterHandlers,
        handleMainFilterChange
    } = useAssignmentLayout({
        entities: state.teachers,
        selectedId: state.selectedTeacher,
        workingItems: state.workingGroups,
        dispatch
    });

    const specialty = selectedTeacherData?.profile?.specialty || "";
    const identification = selectedTeacherData?.profile?.identification || "";

    const onMainFilterChange = handleMainFilterChange({
        teacher_id: actions.handleTeacherChange
    });

    return (
        <AssignmentPageLayout
            title={entityNameTeacherAssignments}
            description="Gestiona los grupos asignados a cada profesor."
            breadcrumb={entityNameTeacherAssignments}
            isEntitySelected={isSelected}
            filtersSlot={
                <TeacherAssignmentsFilters
                    teachers={state.teachers}
                    selectedTeacher={state.selectedTeacher}
                    onFilterChange={onMainFilterChange}
                />
            }
            summarySlot={
                <AssignmentSummary
                    stats={[
                        { label: "Grupos Asignados", value: state.workingGroups.length, type: "stat", variant: "blue" },
                        { label: "Especialidad", value: specialty || "No definida", type: "stat", variant: "warning" },
                        { label: "Identificación", value: identification, type: "stat", variant: "success" }
                    ]}
                />
            }
            availableSlot={
                <AvailableGroups
                    filteredData={state.filteredData}
                    filters={state.filters}
                    isTeacherSelected={isSelected}
                    onAdd={actions.handleAddGroup}
                    {...filterHandlers}
                    data={selectors.availableGroups}
                    subjects={state.subjects}
                />
            }
            currentSlot={
                <AssignedGroups
                    workingGroups={state.workingGroups}
                    subjects={state.subjects}
                    teacherName={teacherName}
                    onRemove={actions.handleRemoveGroup}
                />
            }
        />
    );
}
