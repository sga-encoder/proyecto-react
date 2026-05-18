import { criterionService } from "./CriterionService";
import { rubricService } from "./RubricService";
import { Rubric } from "../../models/Pages/Rubric/Rubric";
import securityService from "../securityService";
import { LocalStorageProvider } from "../../storage/LocalStorageProvider";

const storage = new LocalStorageProvider();

export const GHOST_CRITERION_PREFIX = "CRITERIO-FANTASMA";
export const GHOST_RUBRIC_TITLE = "RUBRICA-FANTASMA";

const getCurrentTeacherId = (): string => {
    let user = securityService.getUser() as any;
    if (!user) {
        try {
            const stored = storage.getItem("user");
            if (stored) user = JSON.parse(stored);
        } catch (e) {
            console.error("Error reading user fallback in ghost scales:", e);
        }
    }
    return user?.profile?.id || "unknown_teacher";
};

export interface ScaleTemplate {
    id: string;
    name: string; // Nombre amigable: "Escala 1 a 5"
    teacherId: string; // Propietario (ID)
}

class GhostCriterionService {

    // Singleton guards: cualquier llamada concurrente comparte el mismo Promise en vuelo
    // en lugar de lanzar una operación duplicada.
    private _ghostRubricPromise: Promise<Rubric | null> | null = null;
    private _seedingPromise: Promise<void> | null = null;

    /**
     * Parses a ghost criterion name string in the format: "CRITERIO-FANTASMA|name:Escala 1 a 5|teacher:teacherId"
     */
    parseGhostCriterionName(fullName: string): { templateName: string; teacherId: string } {
        if (!fullName || !fullName.startsWith(GHOST_CRITERION_PREFIX)) {
            return { templateName: fullName || "", teacherId: "" };
        }

        const parts = fullName.split("|");
        let templateName = "";
        let teacherId = "";

        parts.forEach((part) => {
            if (part.startsWith("name:")) {
                templateName = part.split(":")[1] || "";
            } else if (part.startsWith("teacher:")) {
                teacherId = part.split(":")[1] || "";
            }
        });

        return { templateName, teacherId };
    }

    /**
     * Stringifies components into a composite ghost criterion name
     */
    stringifyGhostCriterionName(templateName: string, teacherId: string): string {
        return `${GHOST_CRITERION_PREFIX}|name:${templateName}|teacher:${teacherId}`;
    }

    /**
     * Asegura la existencia de la rúbrica fantasma global.
     * Las llamadas concurrentes comparten el mismo Promise para evitar creaciones duplicadas.
     */
    ensureGhostRubric(): Promise<Rubric | null> {
        if (this._ghostRubricPromise) return this._ghostRubricPromise;

        this._ghostRubricPromise = (async () => {
            try {
                // Para buscar la rúbrica fantasma, usamos la API directamente.
                const response = await fetch("/api/evaluation/rubrics", {
                    headers: {
                        Authorization: `Bearer ${securityService.getToken()}`
                    }
                });

                const json = await response.json();
                const rawList: Rubric[] = json.data;
                const existing = rawList.find(r => r.title === GHOST_RUBRIC_TITLE || r.title.startsWith(GHOST_RUBRIC_TITLE));

                if (existing) return existing;

                console.log("Creando rúbrica fantasma global...");
                const newRubric = await rubricService.create({
                    title: GHOST_RUBRIC_TITLE,
                    description: "Rúbrica para contener escalas predeterminadas globales y de profesores",
                    is_archived: true,
                    is_public: true
                });
                return newRubric;
            } catch (e) {
                console.error("Error al asegurar la rúbrica fantasma:", e);
                // Reseteamos para que el próximo intento pueda reintentar
                this._ghostRubricPromise = null;
                return null;
            }
        })();

        return this._ghostRubricPromise;
    }

    /**
     * Obtiene todas las plantillas de escala disponibles para el profesor actual
     */
    async getTemplates(): Promise<ScaleTemplate[]> {
        try {
            const ghostRubric = await this.ensureGhostRubric();
            if (!ghostRubric) return [];

            // Obtener todos los criterios del sistema
            const allCriteria = await criterionService.get();
            const currentTeacherId = getCurrentTeacherId();

            // Filtrar todos los criterios que tienen el formato de plantilla, independientemente de la rubric_id.
            // Esto es crucial para rescatar plantillas huérfanas creadas bajo rúbricas fantasma anteriores (ej. tras limpiezas de BD).
            const rawTemplates = allCriteria
                .filter((c) => c.name.startsWith(GHOST_CRITERION_PREFIX))
                .map((c) => {
                    const { templateName, teacherId } = this.parseGhostCriterionName(c.name);
                    return {
                        id: c.id,
                        name: templateName,
                        teacherId
                    };
                })
                .filter((t) => !t.teacherId || t.teacherId === "global" || t.teacherId === currentTeacherId);

            // Deduplicar plantillas por nombre para evitar duplicar las globales o personales
            const uniqueTemplatesMap = new Map<string, ScaleTemplate>();
            rawTemplates.forEach((t) => {
                const key = `${t.name.toLowerCase()}|${(t.teacherId || "global").toLowerCase()}`;
                if (!uniqueTemplatesMap.has(key)) {
                    uniqueTemplatesMap.set(key, t);
                }
            });
            const templates = Array.from(uniqueTemplatesMap.values());

            // Si no hay plantillas cargadas, creamos las plantillas por defecto.
            // El guard _seedingPromise evita que llamadas concurrentes disparen el seeding dos veces.
            if (templates.length === 0) {
                if (!this._seedingPromise) {
                    this._seedingPromise = this.ensureDefaultTemplates(ghostRubric.id);
                }
                await this._seedingPromise;
                // Reseteamos para que futuros reinicios (ej. después de limpiar BD) funcionen
                this._seedingPromise = null;
                return this.getTemplates();
            }

            return templates;
        } catch (error) {
            console.error("Error al obtener plantillas de escalas:", error);
            return [];
        }
    }

    /**
     * Crea una plantilla de escala (criterio fantasma + escalas asociadas) para el profesor actual
     */
    async createTemplate(templateName: string, scales: { name: string; description: string; value: number }[]): Promise<ScaleTemplate | null> {
        try {
            const ghostRubric = await this.ensureGhostRubric();
            if (!ghostRubric) return null;

            const teacherId = getCurrentTeacherId();
            const compositeName = this.stringifyGhostCriterionName(templateName, teacherId);

            // Crear el criterio fantasma
            const criterion = await criterionService.create({
                rubric_id: ghostRubric.id,
                name: compositeName,
                description: `Plantilla de escala "${templateName}" para el profesor con ID ${teacherId}`,
                weight: 0
            });

            if (!criterion) return null;

            // Crear las escalas asociadas
            const { scaleService } = await import("./ScaleService");
            for (const scale of scales) {
                await scaleService.create({
                    criterion_id: criterion.id,
                    name: scale.name,
                    description: scale.description,
                    value: scale.value
                });
            }

            return {
                id: criterion.id,
                name: templateName,
                teacherId
            };
        } catch (error) {
            console.error("Error al crear plantilla de escalas:", error);
            return null;
        }
    }

    /**
     * Crea plantillas globales por defecto si no existen
     */
    private async ensureDefaultTemplates(rubricId: string): Promise<void> {
        try {
            console.log("Poblando plantillas de escala por defecto...");
            
            // 1. Escala Porcentual (100 - 0)
            const pctName = this.stringifyGhostCriterionName("Escala Porcentual (100% - 0%)", "global");
            const pctCrit = await criterionService.create({
                rubric_id: rubricId,
                name: pctName,
                description: "Escala estándar de calificación en porcentaje",
                weight: 0
            });
            if (pctCrit) {
                const { scaleService } = await import("./ScaleService");
                const pctScales = [
                    { name: "Excelente", description: "Desempeño sobresaliente", value: 100 },
                    { name: "Sobresaliente", description: "Supera los estándares", value: 75 },
                    { name: "Aceptable", description: "Cumple con lo requerido", value: 50 },
                    { name: "Insuficiente", description: "No cumple con el mínimo", value: 25 },
                    { name: "Deficiente", description: "Desempeño muy bajo o nulo", value: 0 }
                ];
                for (const s of pctScales) {
                    await scaleService.create({ criterion_id: pctCrit.id, ...s });
                }
            }

            // 2. Escala Numérica (1 a 5)
            const numName = this.stringifyGhostCriterionName("Escala dicotomica (Aprobado/No aprobado)", "global");
            const numCrit = await criterionService.create({
                rubric_id: rubricId,
                name: numName,
                description: "Escala dicotomica estándar del aprobado al no aprobado",
                weight: 0
            });
            if (numCrit) {
                const { scaleService } = await import("./ScaleService");
                const numScales = [
                    { name: "Aprobado", description: "Cumple con lo requerido", value: 100 },
                    { name: "Desaprobado", description: "No cumple con lo requerido", value: 0 }
                ];
                for (const s of numScales) {
                    await scaleService.create({ criterion_id: numCrit.id, ...s });
                }
            }
        } catch (error) {
            console.error("Error al crear plantillas de escala por defecto:", error);
        }
    }

    /**
     * Método legacy por retrocompatibilidad
     */
    async getGhostCriterionId(): Promise<string | null> {
        const ghostRubric = await this.ensureGhostRubric();
        if (!ghostRubric) return null;

        const criteria = await criterionService.get();
        const existing = criteria.find(c => c.name.startsWith(GHOST_CRITERION_PREFIX));
        if (existing) return existing.id;

        // Si no existe, al listar las plantillas se creará la por defecto
        const templates = await this.getTemplates();
        return templates.length > 0 ? templates[0].id : null;
    }
}

export const ghostCriterionService = new GhostCriterionService();
