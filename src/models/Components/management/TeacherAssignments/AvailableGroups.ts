import { Group } from "../../../Pages/Academic/Group";
import { Subject } from "../../../Pages/Academic/Subject";

export interface AvailableGroupsProps {
    filteredData: Group[];
    filters: any;
    isTeacherSelected: boolean;
    onAdd: (group: Group) => void;
    handleSearch: (term: string) => void;
    handleFilteredData: (data: Group[]) => void;
    handleClear: () => void;
    data: Group[]; 
    subjects: Subject[];
}
