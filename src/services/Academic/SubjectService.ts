import { BaseService } from "../BaseService";
import { Subject } from "../../models/Pages/Academic/Subject";
import axios from "axios";

class SubjectService extends BaseService<Subject> {
    constructor() {
        super("/api/academic/subjects");
    }

    async searchById(id: string): Promise<Subject | null> {
        try {
            const result = await axios.get(`${this.apiUrl}/search`, {
                params: {
                    id,
                },
                headers: this.getHeaders(),
            });
            const data = result.data?.data || result.data;
            return data;
        } catch (error) {
            this.handleError(error, "Error al buscar la materia");
            return null;
        }
    }
}

export const subjectService = new SubjectService();
