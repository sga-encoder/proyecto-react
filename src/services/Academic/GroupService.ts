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
     * Sobrescribimos el método get para limpiar el ID del docente fantasma
     * y que la aplicación lo vea como "sin asignar".
     */
    async get(): Promise<Group[]> {
        const groups = await super.get();
        const ghostId = await ghostTeacherService.getGhostTeacherId();

        if (!ghostId) return groups;

        return groups.map(g => {
            if (g.teacher_id === ghostId) {
                return { ...g, teacher_id: "" };
            }
            return g;
        });
    }

    /**
     * Sobrescribimos el método create para asegurar que siempre haya un teacher_id
     */
    async create(payload: Partial<Group>): Promise<Group | null> {
        try {
            // Si no se proporcionó un teacher_id o está vacío, usamos el del docente fantasma
            if (!payload.teacher_id) {
                const ghostId = await ghostTeacherService.getGhostTeacherId();
                if (ghostId) {
                    payload.teacher_id = ghostId;
                }
            }
            return super.create(payload);
        } catch (error) {
            this.handleError(error, "Error al crear el grupo");
            return null;
        }
    }

    /**
     * Sobrescribimos el método update para manejar la desasignación (teacher_id vacío)
     */
    async update(id: string | number, payload: Partial<Group>): Promise<Group | null> {
        try {
            // Si el teacher_id viene vacío, significa que se quiere desasignar -> usamos el fantasma
            if (payload.teacher_id === "") {
                const ghostId = await ghostTeacherService.getGhostTeacherId();
                if (ghostId) {
                    payload.teacher_id = ghostId;
                }
            }
            return super.update(id, payload);
        } catch (error) {
            this.handleError(error, "Error al actualizar el grupo");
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
