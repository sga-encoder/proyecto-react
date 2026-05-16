import { Group } from "../../../Pages/Academic/Group";
import { Subject } from "../../../Pages/Academic/Subject";

export interface AssignedGroupsProps {
    workingGroups: Group[];
    subjects: Subject[];
    teacherName: string;
    onRemove: (group: Group) => void;
}
