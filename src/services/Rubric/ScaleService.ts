import { BaseService } from "../BaseService";
import { Scale } from "../../models/Pages/Rubric/Scale";
import { ghostCriterionService, ScaleTemplate } from "./GhostCriterionService";

export type { ScaleTemplate };

class ScaleService extends BaseService<Scale> {
    constructor() {
        super("/api/evaluation/scales");
        // Inicializamos la rúbrica fantasma global
        ghostCriterionService.ensureGhostRubric();
    }

    /**
     * Obtiene las escalas asociadas a un criterio específico.
     */
    async getScalesByCriterionId(criterionId: string): Promise<Scale[]> {
        try {
            const allScales = await this.get();
            return allScales.filter((scale) => scale.criterion_id === criterionId);
        } catch (error) {
            this.handleError(error, "Error al obtener las escalas del criterio");
            return [];
        }
    }

    /**
     * Obtiene las escalas predeterminadas (las que pertenecen al primer template por defecto)
     */
    async getDefaultScales(): Promise<Scale[]> {
        try {
            const templates = await ghostCriterionService.getTemplates();
            if (templates.length === 0) return [];

            return this.getScalesByCriterionId(templates[0].id);
        } catch (e) {
            console.error("Error al obtener las escalas predeterminadas", e);
            return [];
        }
    }

    /**
     * Obtiene todas las plantillas de escalas disponibles para el profesor actual.
     */
    async getTemplates(): Promise<ScaleTemplate[]> {
        return ghostCriterionService.getTemplates();
    }

    /**
     * Crea una plantilla de escala (criterio fantasma + escalas asociadas) para el profesor actual.
     */
    async createTemplate(templateName: string, scales: Partial<Scale>[]): Promise<ScaleTemplate | null> {
        return ghostCriterionService.createTemplate(templateName, scales as any);
    }
}

export const scaleService = new ScaleService();
export default scaleService;