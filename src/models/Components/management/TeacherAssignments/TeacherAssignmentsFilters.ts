import { Teacher } from "../../../Pages/Management/Users/Teacher";

export interface TeacherAssignmentsFiltersProps {
    teachers: Teacher[];
    selectedTeacher: string;
    onFilterChange: (name: string, value: string) => void;
}
