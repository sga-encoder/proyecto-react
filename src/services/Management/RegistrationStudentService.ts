import { BaseService } from "../BaseService";
import { RegistrationStudent } from "../../models/Pages/Management/RegistrationStudent";
import axios from "axios";

class RegistrationStudentService extends BaseService<RegistrationStudent> {
    constructor() {
        super("/api/academic/registrations");
    }

    async searchByStudentId(student_id: string): Promise<RegistrationStudent> {
       try {
        const response = await axios.get<any>(`${this.apiUrl}/search`, {
            params: {
                student_id,
            },
            headers: this.getHeaders(),
        });
        const data = response.data?.data || response.data;
        return data;
       } catch (error) {
            this.handleError(error,"Error al buscar la matricula");
       }
    }
}

export const registrationStudentService = new RegistrationStudentService();
