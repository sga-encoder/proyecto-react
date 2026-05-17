import { rubricsSpecificToEachTeacher } from "./RubricsSpecificToEachTeacher";
import { Rubric } from "../../models/Pages/Rubric/Rubric";
import securityService from "../securityService";

const getCurrentTeacherId = (): string => {
    const user = securityService.getUser() as any;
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
                if (rubric.title === "RUBRICA-FANTASMA") return false;
                
                // Solo mostramos rúbricas que pertenecen al profesor actual o globales (sin ID de profesor)
                return !rubric.teacherId || rubric.teacherId === currentTeacherId;
            });
        } catch (error) {
            console.error("Error en RubricService.get:", error);
            return [];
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
            return null;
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
            return null;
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
            return null;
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
