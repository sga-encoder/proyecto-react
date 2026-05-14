import { useEnrollmentsState } from "../../hooks/academic/Enrollments/useEnrollmentsState";
import { useEnrollmentsActions } from "../../hooks/academic/Enrollments/useEnrollmentsActions";
import { EnrollmentsFilters } from "../../components/academic/Enrollments/EnrollmentsFilters";
import { EnrollmentsSummary } from "../../components/academic/Enrollments/EnrollmentsSummary";
import { AvailableGroups } from "../../components/academic/Enrollments/AvailableGroups";
import { CurrentEnrollments } from "../../components/academic/Enrollments/CurrentEnrollments";
import Surface from "../../components/ui/layout/Surface";
import Box from "../../components/ui/layout/Box";
import Flex from "../../components/ui/layout/Flex";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import { entityNameEnrollments } from "../../constants/management/enrollmentsConfig";

export default function ManagementEnrollments() {
    const { state, dispatch, selectors, filters } = useEnrollmentsState(12);
    const actions = useEnrollmentsActions({ state, dispatch, selectors });

    const {
        students,
        selectedStudent,
        workingEnrollments,
        groups,
        subjects
    } = state;

    const selectedStudentData = students.find(s => s.id === selectedStudent);
    const studentName = selectedStudentData ? `${selectedStudentData.profile?.first_name ?? ''} ${selectedStudentData.profile?.last_name ?? ''}` : "";

    const totalCredits = (selectedStudentData as any)?.enrollment?.total_credits ?? 0;
    const studentCode = selectedStudentData?.code;
    const primaryRegistration = (selectedStudentData as any)?.registrations?.[0];
    const admissionPeriod = primaryRegistration?.admission_period;
    const careerName = primaryRegistration?.career?.name;
    console.log(careerName)

    return (
        <Box>
            <PageMeta title={entityNameEnrollments} description="Gestión de Inscripciones" />
            <PageBreadcrumb pageTitle={entityNameEnrollments} />

            <Surface variant="card">
                <EnrollmentsFilters
                    students={students}
                    selectedStudent={selectedStudent}
                    onFilterChange={(name, value) => {
                        if (name === "student_id") actions.handleStudentChange(value);
                    }}
                />

                {selectedStudent && (
                    <>
                        <EnrollmentsSummary
                            enrollmentsCount={workingEnrollments.length}
                            totalCredits={totalCredits}
                            studentCode={studentCode}
                            career={careerName}
                            academicPeriod={admissionPeriod ?? "2024-1"}
                        />

                        <Box p={4} smP={6}>
                            <Flex direction="col" gap={8} lgDirection="row" lgAlign="start">
                                <AvailableGroups
                                    filteredData={filters.filteredData}
                                    filters={filters.filters}
                                    isStudentSelected={!!selectedStudent}
                                    onAdd={actions.handleAddEnrollment}
                                    handleFilteredData={filters.handleFilteredData}
                                    handleSearch={filters.handleSearch}
                                    handleFilterChange={filters.handleFilterChange}
                                    handleClear={filters.handleClear}
                                    data={selectors.availableGroups}
                                    subjects={subjects}
                                />

                                <CurrentEnrollments
                                    workingEnrollments={workingEnrollments}
                                    groups={groups}
                                    subjects={subjects}
                                    studentName={studentName}
                                    onRemove={actions.handleRemoveEnrollment}
                                    onSearch={filters.handleSearch}
                                    onClear={filters.handleClear}
                                />
                            </Flex>
                        </Box>
                    </>
                )}
            </Surface>
        </Box>
    );
}
