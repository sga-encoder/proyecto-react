import { ColumnConfig } from "../../models/Components/tables/TableComponent";
import { gradeService } from "../../services/MyCourses/GradeService";

export const getStudentGradeData = (
  student: any,
  state: any,
  evaluationId: string
) => {
  const studentEnrollment = student.enrollment?.subjects?.find(
    (sub: any) => sub.group_id === state.selectedGroup
  );
  if (!studentEnrollment) return { score: "-", status: "PENDIENTE", isLocked: false };

  const evalItem = state.evaluations.find((e: any) => e.id === evaluationId);
  const rubricId = evalItem?.rubric_id;
  if (!rubricId) return { score: "-", status: "PENDIENTE", isLocked: false };

  const matchingGrade = state.gradesList.find((g: any) =>
    gradeService.gradeMatchesEvaluation(g, evaluationId, studentEnrollment.enrollment_id, rubricId)
  );

  if (matchingGrade) {
    return {
      score: matchingGrade.final_score.toFixed(2),
      status: matchingGrade.status === "SENT" ? "ENVIADO" : "BORRADOR",
      isLocked: matchingGrade.is_locked,
    };
  }
  return { score: "-", status: "PENDIENTE", isLocked: false };
};

export const getFinalGradesColumns = (groupEvaluations: any[]): ColumnConfig[] => {
  return [
    {
      label: "Estudiante",
      key: "student",
      type: "imgText" as const,
    },
    ...groupEvaluations.map((evaluation) => ({
      label: `${evaluation.name} (${evaluation.weight}%)`,
      key: `eval_${evaluation.id}`,
      type: "text" as const,
    })),
    {
      label: "Nota Final Ponderada",
      key: "weightedFinalScore",
      type: "custom" as const,
      render: (row: any) => {
        const val = row.weightedFinalScore;
        if (typeof val !== "number") return "-";
        return (
          <span className={`font-black ${val >= 3.0 ? "text-success-600 dark:text-success-400" : "text-error-600 dark:text-error-400"}`}>
            {val.toFixed(2)}
          </span>
        );
      }
    }
  ];
};
