import { SpecificCreateUpdateModalProps } from "../CreateUpdateModal";
import { RegistrationStudent } from "../../../Pages/Management/RegistrationStudent";
import { Student } from "../../../Pages/Management/Users/Student";
import { Career } from "../../../Pages/Academic/Career";

export interface CreateUpdateRegistrationStudentModalProps extends SpecificCreateUpdateModalProps<RegistrationStudent> {
  students: Student[];
  careers: Career[];
}
