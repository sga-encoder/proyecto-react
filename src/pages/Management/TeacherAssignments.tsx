import React from "react";
import AssignmentPageLayout from "../../components/layout/AssignmentPageLayout";
import { useTeacherAssignmentsState } from "../../hooks/management/TeacherAssignments/useTeacherAssignmentsState";
import { useTeacherAssignmentsActions } from "../../hooks/management/TeacherAssignments/useTeacherAssignmentsActions";
import { TeacherAssignmentsFilters } from "../../components/management/TeacherAssignments/TeacherAssignmentsFilters";
import { TeacherAssignmentsSummary } from "../../components/management/TeacherAssignments/TeacherAssignmentsSummary";
import { AvailableGroups } from "../../components/management/TeacherAssignments/AvailableGroups";
import { AssignedGroups } from "../../components/management/TeacherAssignments/AssignedGroups";
import { entityNameTeacherAssignments } from "../../constants/management/teacherAssignmentsConfig";

export default function TeacherAssignments() {
    const { state, dispatch, selectors, filters } = useTeacherAssignmentsState();
    const actions = useTeacherAssignmentsActions({ state, dispatch, selectors });

    const selectedTeacherData = state.teachers.find(
        (t) => (t.profile?.id || t.id) === state.selectedTeacher
    );

    const teacherName = selectedTeacherData
        ? `${selectedTeacherData.profile?.first_name || ""} ${selectedTeacherData.profile?.last_name || ""}`
        : "";

    const specialty = selectedTeacherData?.profile?.specialty || "";
    const identification = selectedTeacherData?.profile?.identification || "";

    return (
        <AssignmentPageLayout
            title={entityNameTeacherAssignments}
            description="Gestiona los grupos asignados a cada profesor."
            breadcrumb={entityNameTeacherAssignments}
            isEntitySelected={!!state.selectedTeacher}
            filtersSlot={
                <TeacherAssignmentsFilters
                    teachers={state.teachers}
                    selectedTeacher={state.selectedTeacher}
                    onFilterChange={(name, value) => {
                        if (name === "teacher_id") {
                            actions.handleTeacherChange(value);
                        }
                    }}
                />
            }
            summarySlot={
                <TeacherAssignmentsSummary
                    assignedGroupsCount={state.workingGroups.length}
                    specialty={specialty}
                    identification={identification}
                />
            }
            availableSlot={
                <AvailableGroups
                    filteredData={state.filteredData}
                    filters={state.filters}
                    isTeacherSelected={!!state.selectedTeacher}
                    onAdd={actions.handleAddGroup}
                    handleSearch={filters.handleSearch}
                    handleFilteredData={filters.handleFilteredData}
                    handleClear={filters.handleClear}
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
