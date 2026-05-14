import { BaseService } from "../BaseService";
import { Enrollment } from "../../models/Pages/Management/Enrollments";
import axios from "axios";
class EnrollmentsService extends BaseService<Enrollment> {
    constructor() {
        super("/api/academic/enrollments");
    }

    async searchByStudentId(student_id: string): Promise<Enrollment[]> {
        try {
            const response = await axios.get<any>(`${this.apiUrl}/search`, {
                params: {
                    student_id,
                },
                headers: this.getHeaders(),
            });
            const data = response.data?.data || response.data;
            return Array.isArray(data) ? data : [];
        } catch (error) {
            this.handleError(error, "Error al buscar la matricula");
        }
    }
}

export const enrollmentsService = new EnrollmentsService();
