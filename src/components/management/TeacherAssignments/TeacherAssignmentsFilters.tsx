import React from "react";
import FilterSection from "../../form/composite/FilterSection";
import { TeacherAssignmentsFiltersProps } from "../../../models/Components/management/TeacherAssignments/TeacherAssignmentsFilters";
import { getColumnsTeachersForAssignment } from "../../../constants/management/teacherAssignmentsConfig";
import { SelectedRowHeader } from "../../common/SelectedRowHeader";

export const TeacherAssignmentsFilters: React.FC<TeacherAssignmentsFiltersProps> = ({
    teachers,
    selectedTeacher,
    onFilterChange,
}) => {
    return (
        <FilterSection
            id="teacher-assignment-filters"
            onClear={() => onFilterChange("teacher_id", "")}
            isAlwaysOpen={true}
            hideClearButton={true}
            filterFields={[
                {
                    type: "table",
                    name: "teacher_id",
                    label: !selectedTeacher ? "Seleccione un docente para gestionar sus grupos" : undefined,
                    subType: "radio",
                    data: teachers,
                    rowKey: "profile.id",
                    columns: getColumnsTeachersForAssignment(),
                    filterConfig: {
                        searchPlaceholder: "Buscar docente por nombre, código o identificación...",
                        searchFields: [
                            (u: any) => `${u.profile?.first_name ?? ""} ${u.profile?.last_name ?? ""}`, 
                            "code", 
                            "email", 
                            (u: any) => u.profile?.identification ?? ""
                        ],
                        onSearch: () => {},
                    },
                    pagination: true,
                    maxRows: 5,
                    shortcutScope: "filter-table",
                    renderSelected: (row: any, onClear: () => void) => (
                        <SelectedRowHeader
                            title={`${row.profile?.first_name} ${row.profile?.last_name}`}
                            subtitle={`Código: ${row.code}`}
                            userAvatar={{ email: row.email }}
                            details={[
                                { label: "Especialidad", value: row.profile?.specialty || "No definida" },
                                ...(row.profile?.identification ? [{ label: "Identificación", value: row.profile.identification }] : []),
                                ...(row.profile?.phone ? [{ label: "Teléfono", value: row.profile.phone }] : [])
                            ]}
                            onClear={onClear}
                            clearText="Cambiar Docente"
                            clearOnEscape={true}
                        />
                    )
                } as any
            ]}
            filterValues={{
                teacher_id: selectedTeacher
            }}
            onFilterChange={onFilterChange}
        />
    );
};
