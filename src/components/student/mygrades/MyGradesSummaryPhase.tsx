import React, { useMemo } from "react";
import { SubjectSummaryTable } from "../SubjectSummaryTable";
import { PhaseManagerProps } from "../../../models/Components/student/StudentComponents";
import { gradeService } from "../../../services/MyCourses/GradeService";

export const MyGradesSummaryPhase: React.FC<PhaseManagerProps> = ({ manager }) => {
  const { state } = manager;

  // Summary: one row per group with weighted average and eval count
  const subjectSummary = useMemo(() => {
    return state.myGroups.map((group: any) => {
      const groupEvals = state.evaluations.filter(
        (e: any) => String(e.group_id) === String(group.id)
      );
      const gradesByEval = groupEvals.map((e: any) => {
        const g = state.grades.find((gr: any) => {
          const { evaluationId } = gradeService.decodeObservations(gr.observations);
          return String(gr.enrollment_id) === String(group.enrollmentId) && evaluationId === String(e.id);
        });
        return { eval: e, grade: g ?? null };
      });

      const scored = gradesByEval.filter((eg: any) => eg.grade !== null);
      const weightedAvg = scored.length > 0
        ? scored.reduce((acc: number, eg: any) => acc + (eg.grade!.final_score ?? 0) * (eg.eval.weight / 100), 0)
        : null;

      const sentCount  = gradesByEval.filter((eg: any) => eg.grade?.status === "SENT").length;
      const draftCount = gradesByEval.filter((eg: any) => eg.grade?.status === "DRAFT").length;

      return {
        id: group.id,
        subjectName: group.subjectName,
        subjectCode: group.subjectCode,
        groupName: group.name,
        groupCode: group.group_code,
        totalEvals: groupEvals.length,
        scoredEvals: scored.length,
        sentCount,
        draftCount,
        weightedAvg,
      };
    });
  }, [state.myGroups, state.evaluations, state.grades]);

  if (subjectSummary.length === 0) return null;

  return <SubjectSummaryTable subjectSummary={subjectSummary} />;
};
