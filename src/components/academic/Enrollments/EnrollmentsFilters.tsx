import React from "react";
import FilterSection from "../../form/composite/FilterSection";
import { getColumnsAllStudentsForEnrollments } from "../../../constants/management/enrollmentsConfig";
import SelectTypeInputs from "../../form/composite/SelectTypeInputs";
import { SelectedRowHeader } from "../../common/SelectedRowHeader";

import { EnrollmentsFiltersProps } from "../../../models/Components/academic/EnrollmentsFilters";

export const EnrollmentsFilters: React.FC<EnrollmentsFiltersProps> = ({
    students,
    selectedStudent,
    registrations,
    selectedCareerId,
    onFilterChange,
    onCareerChange,
}) => {
    const careerOptions = React.useMemo(() => 
        registrations.map(reg => ({
            label: reg.career?.name || "Carrera desconocida",
            value: reg.career?.id
        }))
    , [registrations]);
    return (
        <FilterSection
            id="student-enrollment-filters"
            onClear={() => onFilterChange("student_id", "")}
            isAlwaysOpen={true}
            hideClearButton={true}
            filterFields={[
                {
                    type: "table",
                    name: "student_id",
                    label: !selectedStudent ? "Seleccione un estudiante para comenzar" : undefined,
                    subType: "radio",
                    data: students,
                    columns: getColumnsAllStudentsForEnrollments(),
                    filterConfig: {
                        searchPlaceholder: "Buscar estudiante por nombre, código o identificación...",
                        searchFields: [(u: any) => `${u.profile?.first_name ?? ""} ${u.profile?.last_name ?? ""}`, "code", "email", (u: any) => u.profile?.identification ?? ""],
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
                                { label: "Correo electrónico", value: row.email },
                                ...(row.profile?.identification ? [{ label: "Identificación", value: row.profile.identification }] : []),
                                ...(row.profile?.phone ? [{ label: "Teléfono", value: row.profile.phone }] : [])
                            ]}
                            onClear={onClear}
                            clearText="Cambiar Estudiante"
                            clearOnEscape={true}
                            customChildren={
                                careerOptions.length > 1 ? (
                                    <div className="w-64">
                                        <SelectTypeInputs
                                            type="select"
                                            options={careerOptions}
                                            value={selectedCareerId}
                                            onChange={onCareerChange}
                                            placeholder="Seleccionar carrera"
                                            shortcutKey="c"
                                        />
                                    </div>
                                ) : undefined
                            }
                        />
                    )
                } as any
            ]}
            filterValues={{
                student_id: selectedStudent
            }}
            onFilterChange={onFilterChange}
        />
    );
};
