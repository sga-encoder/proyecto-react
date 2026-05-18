import { BaseService } from "../BaseService";
import { Evaluation } from "../../models/Pages/Evaluation/Evaluation";

class EvaluationService extends BaseService<Evaluation> {
    constructor() {
        super("/api/evaluation/evaluations");
    }
}

export const evaluationService = new EvaluationService();
