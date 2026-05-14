import { BaseService } from "../BaseService";
import { Group } from "../../models/Pages/Academic/Group";
import { ghostTeacherService } from "./GhostTeacherService";
import axios from "axios";

class GroupService extends BaseService<Group> {
    constructor() {
        super("/api/academic/groups");
        // Iniciamos la verificación del docente fantasma al construir el servicio
        ghostTeacherService.getGhostTeacherId();
    }

    /**
     * Sobrescribimos el método create para asegurar que siempre haya un teacher_id
     */
    async create(payload: Partial<Group>): Promise<Group | null> {
        try {
            // Si no se proporcionó un teacher_id, usamos el del docente fantasma
            if (!payload.teacher_id) {
                const ghostId = await ghostTeacherService.getGhostTeacherId();
                if (ghostId) {
                    payload.teacher_id = ghostId;
                } else {
                    console.error("No se pudo obtener el ID del docente fantasma. La creación del grupo podría fallar.");
                }
            }
            return super.create(payload);
        } catch (error) {
            this.handleError(error, "Error al crear el grupo");
            return null;
        }
    }

    async searchById(id: number): Promise<Group | null> {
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
            this.handleError(error, "Error al buscar el grupo");
            return null;
        }
    }
}

export const groupService = new GroupService();
