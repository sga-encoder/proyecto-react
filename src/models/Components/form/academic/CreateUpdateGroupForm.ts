import { Group } from "../../../Pages/Academic/Group";
import { CreateUpdateFormProps } from "../../modal/CreateUpdateModal";
import { Subject } from "../../../Pages/Academic/Subject";
import { Semester } from "../../../Pages/Academic/Semester";

export interface CreateUpdateGroupFormProps extends CreateUpdateFormProps<Group> {
    subjects: Subject[];
    semesters: Semester[];
}
