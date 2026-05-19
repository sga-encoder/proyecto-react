import { BaseService } from "../BaseService";
import { Criterion } from "../../models/Pages/Rubric/Criterion";

class CriterionService extends BaseService<Criterion> {
    constructor() {
        super("/api/evaluation/criteria");
    }

    async getCriterionByRubricId(rubricId: string | number): Promise<Criterion[]> {
        try {
            const data = await this.get();
            return data.filter((criterion: Criterion) => String(criterion.rubric_id) === String(rubricId));
        } catch (e) {
            this.handleError(e, "Error al obtener los criterios de la rúbrica");
            return [];
        }
    }

    async create(payload: Partial<Criterion & { scales?: any[] }>): Promise<Criterion | null> {
        try {
            const { scales, ...criterionData } = payload;
            const newCriterion = await super.create(criterionData);

            if (newCriterion && scales && scales.length > 0) {
                const { scaleService } = await import("./ScaleService");
                for (const scale of scales) {
                    await scaleService.create({
                        ...scale,
                        criterion_id: newCriterion.id
                    });
                }
            }
            return newCriterion;
        } catch (error) {
            this.handleError(error, "Error al crear el criterio");
            return null;
        }
    }

    async update(id: string | number, payload: Partial<Criterion & { scales?: any[] }>): Promise<Criterion | null> {
        try {
            const { scales, ...criterionData } = payload;
            const updatedCriterion = await super.update(id, criterionData);

            if (updatedCriterion && scales) {
                const { scaleService } = await import("./ScaleService");
                // 1. Obtener las escalas actuales
                const currentScales = await scaleService.getScalesByCriterionId(String(id));

                // 2. Eliminar escalas que ya no están
                const payloadScaleIds = scales.map(s => s.id).filter(Boolean);
                for (const curScale of currentScales) {
                    if (!payloadScaleIds.includes(curScale.id)) {
                        await scaleService.delete(curScale.id);
                    }
                }

                // 3. Crear o actualizar escalas
                for (const scale of scales) {
                    if (scale.id) {
                        const { id: scaleId, created_at, updated_at, ...scaleData } = scale;
                        await scaleService.update(scaleId, scaleData);
                    } else {
                        await scaleService.create({
                            ...scale,
                            criterion_id: String(id)
                        });
                    }
                }
            }
            return updatedCriterion;
        } catch (error) {
            this.handleError(error, "Error al actualizar el criterio");
            return null;
        }
    }
}

export const criterionService = new CriterionService();