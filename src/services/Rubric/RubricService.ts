import { rubricsSpecificToEachTeacher } from "./RubricsSpecificToEachTeacher";
import { Rubric } from "../../models/Pages/Rubric/Rubric";
import securityService from "../securityService";
import { LocalStorageProvider } from "../../storage/LocalStorageProvider";

const storage = new LocalStorageProvider();

const getCurrentTeacherId = (): string => {
    let user = securityService.getUser() as any;
    if (!user) {
        try {
            const stored = storage.getItem("user");
            if (stored) user = JSON.parse(stored);
        } catch (e) {
            console.error("Error reading user fallback in rubrics core:", e);
        }
    }
    return user?.profile?.id || "unknown_teacher";
};

class RubricService {
    /**
     * Consigue las rúbricas filtradas por profesor y listas para la aplicación
     */
    async get(): Promise<Rubric[]> {
        try {
            const parsedRubrics = await rubricsSpecificToEachTeacher.getParsedRubrics();
            const currentTeacherId = getCurrentTeacherId();

            return parsedRubrics.filter((rubric) => {
                // Ignoramos la rúbrica fantasma en la lista estándar de rúbricas
                if (rubric.title === "RUBRICA-FANTASMA" || rubric.evaluationId) return false;
                
                // Solo mostramos rúbricas que pertenecen al profesor actual o globales (sin ID de profesor)
                return !rubric.teacherId || rubric.teacherId === currentTeacherId;
            });
        } catch (error) {
            console.error("Error en RubricService.get:", error);
            throw error;
        }
    }

    /**
     * Consigue todas las rúbricas, incluyendo los clones |eval:
     * Útil para mapear IDs a nombres en las tablas.
     */
    async getAllIncludingClones(): Promise<Rubric[]> {
        try {
            const parsedRubrics = await rubricsSpecificToEachTeacher.getParsedRubrics();
            const currentTeacherId = getCurrentTeacherId();

            return parsedRubrics.filter((rubric) => {
                if (rubric.title === "RUBRICA-FANTASMA") return false;
                return !rubric.teacherId || rubric.teacherId === currentTeacherId;
            });
        } catch (error) {
            console.error("Error en RubricService.getAllIncludingClones:", error);
            throw error;
        }
    }

    /**
     * Consigue una rúbrica por ID con el título limpio
     */
    async getById(id: string | number): Promise<Rubric | null> {
        try {
            return await rubricsSpecificToEachTeacher.getParsedRubricById(id);
        } catch (error) {
            console.error("Error en RubricService.getById:", error);
            throw error;
        }
    }

    /**
     * Crea una rúbrica nueva pasando el título limpio
     */
    async create(payload: Partial<Rubric>): Promise<Rubric | null> {
        try {
            return await rubricsSpecificToEachTeacher.createParsedRubric(payload);
        } catch (error) {
            console.error("Error en RubricService.create:", error);
            throw error;
        }
    }

    /**
     * Actualiza una rúbrica pasando el título limpio
     */
    async update(id: string | number, payload: Partial<Rubric>): Promise<Rubric | null> {
        try {
            return await rubricsSpecificToEachTeacher.updateParsedRubric(id, payload);
        } catch (error) {
            console.error("Error en RubricService.update:", error);
            throw error;
        }
    }

    /**
     * Propiedad para compatibilidad con useCrud y hooks genéricos
     */
    get apiUrl() {
        return (rubricsSpecificToEachTeacher as any).apiUrl;
    }
}

export const rubricService = new RubricService();
export default rubricService;
