import { BaseService } from "../BaseService";
import { Evaluation } from "../../models/Pages/Evaluation/Evaluation";
import { rubricService } from "../Rubric/RubricService";
import { criterionService } from "../Rubric/CriterionService";
import { scaleService } from "../Rubric/ScaleService";

const EVAL_RUBRIC_PREFIX = "|eval:";

class EvaluationService extends BaseService<Evaluation> {
    constructor() {
        super("/api/evaluation/evaluations");
    }

    private async cloneRubricForEvaluation(rubricId: string, evaluationId: string): Promise<string> {
        if (!rubricId) return rubricId;
        
        const originalRubric = await rubricService.getById(rubricId);
        if (!originalRubric || originalRubric.evaluationId) {
            return rubricId; // Already cloned or invalid
        }

        // Clone Rubric
        const clonedRubric = await rubricService.create({
            title: `${originalRubric.title}${EVAL_RUBRIC_PREFIX}${evaluationId}`,
            description: originalRubric.description,
            is_public: true, // Needs to be public to be used in evaluation
            is_archived: false,
        } as any);

        if (!clonedRubric) {
            console.error("Failed to clone rubric");
            return rubricId; // Fallback a la rúbrica original si falla
        }

        // Clone Criteria and Scales
        const criteria = await criterionService.getCriterionByRubricId(rubricId);
        for (const criterion of criteria) {
            const clonedCriterion = await criterionService.create({
                rubric_id: clonedRubric.id,
                name: criterion.name,
                description: criterion.description,
                weight: criterion.weight,
            } as any);

            if (!clonedCriterion) {
                console.error(`Failed to clone criterion: ${criterion.name}`);
                continue;
            }

            const scales = await scaleService.getScalesByCriterionId(criterion.id);
            for (const scale of scales) {
                await scaleService.create({
                    criterion_id: clonedCriterion.id,
                    name: scale.name,
                    description: scale.description,
                    value: scale.value,
                } as any);
            }
        }

        return clonedRubric.id;
    }

    async create(data: Partial<Evaluation>): Promise<Evaluation | null> {
        // First create the evaluation to get its ID
        const createdEvaluation = await super.create(data);
        if (!createdEvaluation) return null;
        
        // If it has a rubric, clone it and update the evaluation
        if (data.rubric_id) {
            const clonedRubricId = await this.cloneRubricForEvaluation(data.rubric_id, createdEvaluation.id);
            if (clonedRubricId !== data.rubric_id) {
                return await super.update(createdEvaluation.id, { rubric_id: clonedRubricId });
            }
        }
        return createdEvaluation;
    }

    async update(id: string | number, data: Partial<Evaluation>): Promise<Evaluation | null> {
        if (data.rubric_id) {
            data.rubric_id = await this.cloneRubricForEvaluation(data.rubric_id, String(id));
        }
        return super.update(id, data);
    }
}

export const evaluationService = new EvaluationService();
