import { useEnrollmentsState } from "../../hooks/academic/Enrollments/useEnrollmentsState";
import { useEnrollmentsActions } from "../../hooks/academic/Enrollments/useEnrollmentsActions";
import { EnrollmentsFilters } from "../../components/academic/Enrollments/EnrollmentsFilters";
import { AvailableGroups } from "../../components/academic/Enrollments/AvailableGroups";
import { CurrentEnrollments } from "../../components/academic/Enrollments/CurrentEnrollments";
import AssignmentPageLayout from "../../components/layout/AssignmentPageLayout";
import AssignmentSummary from "../../components/layout/AssignmentSummary";
import { entityNameEnrollments } from "../../constants/management/enrollmentsConfig";
import { useAssignmentLayout } from "../../hooks/useAssignmentLayout";

export default function ManagementEnrollments() {
    const { state, dispatch, selectors } = useEnrollmentsState(12);
    const actions = useEnrollmentsActions({ state, dispatch, selectors });
    const {
        students,
        selectedStudent,
        selectedCareerId,
        workingEnrollments,
        subjects
    } = state;

    const { 
        isSelected, 
        selectedEntity: selectedStudentData, 
        displayName: studentName,
        filterHandlers,
        handleMainFilterChange
    } = useAssignmentLayout({
        entities: students,
        selectedId: selectedStudent,
        workingItems: workingEnrollments,
        dispatch
    });

    const totalCredits = selectors.totalCredits ?? 0;
    // const studentCode = selectedStudentData?.code;
    const registrations = (selectedStudentData as any)?.registration || (selectedStudentData as any)?.registrations || [];
    const primaryRegistration = registrations.find((r: any) => r.career?.id === selectedCareerId) || registrations[0];
    const admissionPeriod = primaryRegistration?.admission_period;
    const careerName = primaryRegistration?.career?.name;

    const onMainFilterChange = handleMainFilterChange({
        student_id: actions.handleStudentChange,
        career_id: actions.handleCareerChange // Opcional si se quiere unificar
    });

    const availableCredits = selectors.creditLimit - totalCredits;
    const creditVariant = totalCredits >= selectors.creditLimit ? "error" : totalCredits >= 9 ? "warning" : "emerald";
    const availableVariant = availableCredits <= 0 ? "error" : availableCredits <= 3 ? "warning" : "blue";

    return (
        <AssignmentPageLayout
            title={entityNameEnrollments}
            description="Gestión de Inscripciones"
            breadcrumb={entityNameEnrollments}
            isEntitySelected={isSelected}
            filtersSlot={
                <EnrollmentsFilters
                    students={students}
                    selectedStudent={selectedStudent}
                    registrations={registrations}
                    selectedCareerId={selectedCareerId}
                    onFilterChange={onMainFilterChange}
                    onCareerChange={actions.handleCareerChange}
                />
            }
            summarySlot={
                <AssignmentSummary
                    stats={[
                        { label: "Materias Inscritas", value: workingEnrollments.length, type: "stat", variant: "blue" },
                        { label: `Créditos Usados / ${selectors.creditLimit}`, value: `${totalCredits} / ${selectors.creditLimit}`, type: "stat", variant: creditVariant },
                        { label: "Créditos Disponibles", value: availableCredits, type: "stat", variant: availableVariant },
                        ...(careerName ? [{ label: "Carrera", value: careerName, hideOnMobile: true }] : []),
                        { label: "Periodo Académico", value: admissionPeriod ?? "2024-1" }
                    ]}
                />
            }
            availableSlot={
                <AvailableGroups
                    filteredData={state.filteredData}
                    filters={state.filters}
                    isStudentSelected={isSelected}
                    onAdd={actions.handleAddEnrollment}
                    {...filterHandlers}
                    data={selectors.availableGroups}
                    subjects={subjects}
                />
            }
            currentSlot={
                <CurrentEnrollments
                    data={selectors.enrolledGroups}
                    studentName={studentName}
                    onRemove={actions.handleRemoveEnrollment}
                    onSearch={filterHandlers.handleSearch}
                    onClear={filterHandlers.handleClear}
                />
            }
        />
    );
}

