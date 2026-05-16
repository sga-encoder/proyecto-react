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
        selectedCareerId,
        workingEnrollments,
        subjects
    } = state;

    const selectedStudentData = students.find(s => s.id === selectedStudent);
    const studentName = selectedStudentData ? `${selectedStudentData.profile?.first_name ?? ''} ${selectedStudentData.profile?.last_name ?? ''}` : "";

    const totalCredits = selectors.totalCredits;
    const studentCode = selectedStudentData?.code;
    const registrations = (selectedStudentData as any)?.registration || (selectedStudentData as any)?.registrations || [];
    const primaryRegistration = registrations.find((r: any) => r.career?.id === selectedCareerId) || registrations[0];
    const admissionPeriod = primaryRegistration?.admission_period;
    const careerName = primaryRegistration?.career?.name;


    return (
        <Box>
            <PageMeta title={entityNameEnrollments} description="Gestión de Inscripciones" />
            <PageBreadcrumb pageTitle={entityNameEnrollments} />

            <Surface variant="card">
                <EnrollmentsFilters
                    students={students}
                    selectedStudent={selectedStudent}
                    registrations={registrations}
                    selectedCareerId={selectedCareerId}
                    onFilterChange={(name, value) => {
                        if (name === "student_id") actions.handleStudentChange(value);
                    }}
                    onCareerChange={actions.handleCareerChange}
                />

                {selectedStudent && (
                    <>
                        <EnrollmentsSummary
                            enrollmentsCount={workingEnrollments.length}
                            totalCredits={totalCredits}
                            maxCredits={selectors.creditLimit}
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
                                    data={selectors.enrolledGroups}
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
