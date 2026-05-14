import { SpecificCreateUpdateModalProps } from "../CreateUpdateModal";
import { Group } from "../../../Pages/Academic/Group";
import { Subject } from "../../../Pages/Academic/Subject";
import { Semester } from "../../../Pages/Academic/Semester";

export interface CreateUpdateGroupModalProps extends SpecificCreateUpdateModalProps<Group> {
  subjects: Subject[];
  semesters: Semester[];
}
