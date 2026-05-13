import { BaseService } from "../BaseService";
import { RegistrationStudent } from "../../models/Pages/Management/RegistrationStudent";

class RegistrationStudentService extends BaseService<RegistrationStudent> {
    constructor() {
        super("/api/academic/registrations");
    }
}

export const registrationStudentService = new RegistrationStudentService();
