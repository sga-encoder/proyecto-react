import { BaseService } from "../BaseService";
import { Grade } from "../../models/Pages/MyCourses/Grade";

class GradeService extends BaseService<Grade> {
    constructor() {
        super("/api/evaluation/grades");
    }

    private EVAL_PREFIX = "GRADE_EVAL";

    public encodeObservations(evaluationId: string, realObservations: string): string {
        return `${this.EVAL_PREFIX}|eval:${evaluationId}|${realObservations || ""}`;
    }

    public decodeObservations(raw: string | null | undefined): { evaluationId: string; observations: string } {
        if (!raw || !raw.startsWith(this.EVAL_PREFIX)) {
            return { evaluationId: "", observations: raw ?? "" };
        }
        const withoutPrefix = raw.slice(this.EVAL_PREFIX.length + 1);
        const match = withoutPrefix.match(/^eval:([^|]*)\|([\s\S]*)/);
        if (match) {
            return { evaluationId: match[1], observations: match[2] };
        }
        return { evaluationId: "", observations: raw };
    }

    public gradeMatchesEvaluation(grade: Grade | any, evaluationId: string, enrollmentId: string, rubricId: string): boolean {
        if (grade.enrollment_id !== enrollmentId || grade.rubric_id !== rubricId) return false;
        const { evaluationId: decodedEvalId } = this.decodeObservations(grade.observations);
        return decodedEvalId === evaluationId;
    }
}

export const gradeService = new GradeService();
