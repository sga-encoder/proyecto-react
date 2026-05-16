import { Group } from "../../../../models/Pages/Academic/Group";
import { Subject } from "../../../../models/Pages/Academic/Subject";

export interface AvailableGroupsProps {
    filteredData: any[];
    filters: any;
    isStudentSelected: boolean;
    onAdd: (group: Group) => void;
    handleFilteredData: (data: any[]) => void;
    handleSearch: (query: string) => void;
    handleFilterChange: (name: string, value: string) => void;
    handleClear: () => void;
    data: any[];
    subjects: Subject[];
}
