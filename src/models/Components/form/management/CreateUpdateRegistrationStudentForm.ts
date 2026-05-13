import { RegistrationStudent } from "../../../Pages/Management/RegistrationStudent";
import { CreateUpdateFormProps } from "../../modal/CreateUpdateModal";
import { Student } from "../../../Pages/Management/Users/Student";
import { Career } from "../../../Pages/Academic/Career";

export interface CreateUpdateRegistrationStudentFormProps extends CreateUpdateFormProps<RegistrationStudent> {
    students: Student[];
    careers: Career[];
}
