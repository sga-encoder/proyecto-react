import { BaseService } from "../BaseService";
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
            console.error("Error reading user fallback in rubrics:", e);
        }
    }
    return user?.profile?.id || "unknown_teacher";
};

class RubricsSpecificToEachTeacher extends BaseService<Rubric> {
    constructor() {
        super("/api/evaluation/rubrics");
    }

    /**
     * Parses a composite rubric title: "Original Title|teacher:teacherId"
     */
    parseTitle(fullTitle: string): { displayTitle: string; teacherId: string; evaluationId: string } {
        if (!fullTitle) return { displayTitle: "", teacherId: "", evaluationId: "" };
        
        let teacherId = "";
        let evaluationId = "";
        let displayTitle = fullTitle;
        
        const teacherMatch = fullTitle.match(/\|teacher:([^|]*)/);
        if (teacherMatch) {
            teacherId = teacherMatch[1];
            displayTitle = displayTitle.replace(teacherMatch[0], "");
        }

        const evalMatch = displayTitle.match(/\|eval:([^|]*)/);
        if (evalMatch) {
            evaluationId = evalMatch[1];
            displayTitle = displayTitle.replace(evalMatch[0], "");
        }

        return { displayTitle, teacherId, evaluationId };
    }

    /**
     * Stringifies components into a composite rubric title
     */
    stringifyTitle(displayTitle: string): string {
        return `${displayTitle}|teacher:${getCurrentTeacherId()}`;
    }

    /**
     * Maps raw API data to Rubric with clean title and teacherId
     */
    mapRubric(raw: Rubric): Rubric {
        const { displayTitle, teacherId, evaluationId } = this.parseTitle(raw.title || "");
        return {
            ...raw,
            title: displayTitle, // El título para el resto de la aplicación es siempre el limpio
            teacherId,
            evaluationId
        };
    }

    /**
     * Trae y formatea las rúbricas crudas del backend
     */
    async getParsedRubrics(): Promise<Rubric[]> {
        const rawRubrics = await super.get();
        return rawRubrics.map((r) => this.mapRubric(r));
    }

    /**
     * Trae y formatea una rúbrica específica por su ID
     */
    async getParsedRubricById(id: string | number): Promise<Rubric | null> {
        const rawRubric = await super.getById(id);
        return rawRubric ? this.mapRubric(rawRubric) : null;
    }

    /**
     * Crea una rúbrica en el backend con el título compuesto
     */
    async createParsedRubric(payload: Partial<Rubric>): Promise<Rubric | null> {
        const displayTitle = payload.title || "";
        const compositeTitle = this.stringifyTitle(displayTitle);
        
        // Remove frontend-only fields and relationships before sending to the backend
        const { 
            teacherId, 
            criteria, 
            id: _, 
            created_at, 
            updated_at, 
            ...backendPayload 
        } = payload as any;
        
        const response = await super.create({
            ...backendPayload,
            title: compositeTitle
        });
        
        return response ? this.mapRubric(response) : null;
    }

    /**
     * Actualiza una rúbrica en el backend con el título compuesto
     */
    async updateParsedRubric(id: string | number, payload: Partial<Rubric>): Promise<Rubric | null> {
        const displayTitle = payload.title || "";
        const compositeTitle = this.stringifyTitle(displayTitle);

        // Remove frontend-only fields and relationships before sending to the backend
        // to prevent SQLAlchemy 500 errors when attempting to setattr a list of dicts.
        const { 
            teacherId, 
            criteria, 
            id: _, 
            created_at, 
            updated_at, 
            ...backendPayload 
        } = payload as any;

        const response = await super.update(id, {
            ...backendPayload,
            title: compositeTitle
        });

        return response ? this.mapRubric(response) : null;
    }
}

export const rubricsSpecificToEachTeacher = new RubricsSpecificToEachTeacher();
export default rubricsSpecificToEachTeacher;
