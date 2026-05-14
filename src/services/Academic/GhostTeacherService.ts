import { teacherService } from "../Management/Users/teacherService";
import { RegisterTeacher } from "../../models/Pages/Management/Users/Teacher";

export const GHOST_TEACHER_IDENTIFICATION = "TCH-PENDIENTE";

class GhostTeacherService {
    private ghostTeacherId: string | null = null;
    private initPromise: Promise<string | null> | null = null;

    async getGhostTeacherId(): Promise<string | null> {
        if (this.ghostTeacherId) return this.ghostTeacherId;
        if (this.initPromise) return this.initPromise;

        this.initPromise = this.ensureGhostTeacher();
        return this.initPromise;
    }

    private async ensureGhostTeacher(): Promise<string | null> {
        try {
            // 1. Buscar si ya existe
            const results = await teacherService.searchByIdentification(GHOST_TEACHER_IDENTIFICATION);
            // Verificamos si hay algún resultado con esa identificación exacta
            const existing = results.find(u => u.profile?.identification === GHOST_TEACHER_IDENTIFICATION);

            if (existing) {
                this.ghostTeacherId = existing.profile?.id || null;
                return this.ghostTeacherId;
            }

            // 2. Si no existe, crear el usuario fantasma
            console.log("Creando usuario docente fantasma para asignaciones pendientes...");
            
            const ghostData: RegisterTeacher = {
                email: "docente.pendiente@sistema.edu",
                password: "GhostPassword123!", // En un entorno real, esto debería ser más seguro
                code: "GHOST-TCH",
                phone: "123456789",
                role: "TEACHER",
                first_name: "Pendiente",
                last_name: "Asignación",
                identification: GHOST_TEACHER_IDENTIFICATION,
                specialty: "Soporte Técnico"
            };

            const newUser = await teacherService.create(ghostData);
            
            if (newUser && newUser.profile) {
                this.ghostTeacherId = newUser.profile.id;
                return this.ghostTeacherId;
            }

            return null;
        } catch (error) {
            console.error("Error al asegurar el usuario docente fantasma:", error);
            return null;
        }
    }
}

export const ghostTeacherService = new GhostTeacherService();
