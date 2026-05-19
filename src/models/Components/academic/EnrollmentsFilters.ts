export interface EnrollmentsFiltersProps {
    students: any[];
    selectedStudent: string;
    registrations: any[];
    selectedCareerId: string;
    onFilterChange: (name: string, value: string) => void;
    onCareerChange: (id: string) => void;
}
