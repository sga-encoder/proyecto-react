import { useState, useMemo, useEffect } from "react";
import { useGradeManager } from "./useGradeManager";
import { getStudentGradeData, getFinalGradesColumns } from "../../constants/mycourses/finalGradeConfig";
import { gradeService } from "../../services/MyCourses/GradeService";
import { semesterService } from "../../services/Academic/SemesterService";
import UserAvatar from "../../components/common/UserAvatar";

export const useFinalGrades = () => {
  const manager = useGradeManager();
  const { state } = manager;
  const [saving, setSaving] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [semesters, setSemesters] = useState<any[]>([]);

  useEffect(() => {
    const loadSemesters = async () => {
      try {
        const data = await semesterService.get();
        setSemesters(data);
      } catch (err) {
        console.error("Error loading semesters in useFinalGrades:", err);
      }
    };
    loadSemesters();
  }, []);

  // Check if the current group's semester is active
  const isSemesterActive = useMemo(() => {
    if (!state.selectedGroup || semesters.length === 0) return true;
    const group = state.groups.find((g) => g.id === state.selectedGroup);
    if (!group) return true;
    const semester = semesters.find((s) => s.id === group.semester_id);
    return semester ? semester.is_active : true;
  }, [state.selectedGroup, state.groups, semesters]);

  const groupEvaluations = useMemo(() => {
    if (!state.selectedGroup) return [];
    return state.evaluations.filter((e) => e.group_id === state.selectedGroup);
  }, [state.evaluations, state.selectedGroup]);

  const groupStudents = useMemo(() => {
    if (!state.selectedGroup) return [];
    return state.students.filter((s) =>
      s.enrollment?.subjects?.some((sub: any) => sub.group_id === state.selectedGroup)
    );
  }, [state.students, state.selectedGroup]);

  // Compute final rows
  const rows = useMemo(() => {
    if (!state.selectedGroup) return [];
    return groupStudents.map((student) => {
      const studentRow: any = {
        id: student.id,
        student: {
          text: `${student.profile?.first_name} ${student.profile?.last_name}`,
          subText: `Código: ${student.code} | Doc: ${student.profile?.identification}`,
          imgSrc: <UserAvatar seed={student.email} size={32} />
        }
      };

      let finalScore = 0;
      let hasGrades = false;

      groupEvaluations.forEach((evaluation) => {
        const gradeData = getStudentGradeData(student, state, evaluation.id);
        studentRow[`eval_${evaluation.id}`] = gradeData.score;
        const score = parseFloat(gradeData.score);
        if (!isNaN(score)) {
          finalScore += score * (Number(evaluation.weight) / 100);
          hasGrades = true;
        }
      });

      studentRow.weightedFinalScore = hasGrades ? finalScore : null;
      return studentRow;
    });
  }, [groupStudents, groupEvaluations, state]);

  // Compute stats for AssignmentSummary
  const stats = useMemo(() => {
    if (groupStudents.length === 0) return [];
    
    let completas = 0;
    let faltantes = 0;
    let highest = -1;
    let lowest = 101;
    
    groupStudents.forEach((student) => {
      let hasAll = true;
      let finalScore = 0;
      let hasAny = false;
      
      groupEvaluations.forEach((evaluation) => {
        const gradeData = getStudentGradeData(student, state, evaluation.id);
        const score = parseFloat(gradeData.score);
        if (isNaN(score)) {
          hasAll = false;
        } else {
          finalScore += score * (Number(evaluation.weight) / 100);
          hasAny = true;
        }
      });
      
      if (hasAll && groupEvaluations.length > 0) {
        completas++;
      } else {
        faltantes++;
      }
      
      if (hasAny) {
        if (finalScore > highest) highest = finalScore;
        if (finalScore < lowest) lowest = finalScore;
      }
    });

    return [
      { label: "Estudiantes Completos", value: completas, type: "stat" as const, variant: "success" as const },
      { label: "Calificaciones Faltantes", value: faltantes, type: "stat" as const, variant: (faltantes > 0 ? "error" as const : "success" as const) },
      { label: "Nota Más Alta", value: highest >= 0 ? highest.toFixed(2) : "-", type: "stat" as const, variant: "blue" as const },
      { label: "Nota Más Baja", value: lowest <= 100 ? lowest.toFixed(2) : "-", type: "stat" as const, variant: "warning" as const },
    ];
  }, [groupStudents, groupEvaluations, state]);

  const missingGradesCount = useMemo(() => {
    if (groupStudents.length === 0) return 0;
    let count = 0;
    groupStudents.forEach((student) => {
      let hasAll = true;
      groupEvaluations.forEach((evaluation) => {
        const gradeData = getStudentGradeData(student, state, evaluation.id);
        const score = parseFloat(gradeData.score);
        if (isNaN(score)) {
          hasAll = false;
        }
      });
      if (!hasAll) count++;
    });
    return count;
  }, [groupStudents, groupEvaluations, state]);

  // Compute table columns
  const columns = useMemo(() => {
    return getFinalGradesColumns(groupEvaluations);
  }, [groupEvaluations]);

  // Compute summaryRow (averages)
  const summaryRow = useMemo(() => {
    if (groupStudents.length === 0) return null;
    const summary: any = {
      student: {
        text: "Promedios",
        subText: `${groupStudents.length} Estudiantes`,
        imgSrc: <div className="w-10 h-10 bg-brand-100 dark:bg-brand-900/30 text-brand-600 rounded-full flex items-center justify-center font-bold text-sm">Σ</div>
      }
    };

    let totalWeighted = 0;
    let countWeighted = 0;

    groupEvaluations.forEach((evaluation) => {
      let sum = 0;
      let count = 0;
      groupStudents.forEach((student) => {
        const gradeData = getStudentGradeData(student, state, evaluation.id);
        const score = parseFloat(gradeData.score);
        if (!isNaN(score)) {
          sum += score;
          count++;
        }
      });
      summary[`eval_${evaluation.id}`] = count > 0 ? (sum / count).toFixed(2) : "-";
    });

    groupStudents.forEach((student) => {
      let finalScore = 0;
      let hasGrades = false;
      groupEvaluations.forEach((evaluation) => {
        const gradeData = getStudentGradeData(student, state, evaluation.id);
        const score = parseFloat(gradeData.score);
        if (!isNaN(score)) {
          finalScore += score * (Number(evaluation.weight) / 100);
          hasGrades = true;
        }
      });
      if (hasGrades) {
        totalWeighted += finalScore;
        countWeighted++;
      }
    });

    summary.weightedFinalScore = countWeighted > 0 ? totalWeighted / countWeighted : 0;
    return summary;
  }, [groupStudents, groupEvaluations, state]);

  const handleConfirmOfficial = async () => {
    if (saving) return;
    setSaving(true);
    try {
      const drafts = state.gradesList.filter((g) => {
        const studentEnrollment = groupStudents.some(
          (s) => s.enrollment?.subjects?.some((sub: any) => sub.enrollment_id === g.enrollment_id)
        );
        if (!studentEnrollment) return false;
        
        const { evaluationId } = gradeService.decodeObservations(g.observations);
        const isEvalInGroup = groupEvaluations.some((e) => e.id === evaluationId);
        return isEvalInGroup && g.status === "DRAFT";
      });

      await Promise.all(
        drafts.map((g) => {
          const { id, enrollment_id, rubric_id, final_score, observations } = g;
          return gradeService.update(id, {
            id,
            enrollment_id,
            rubric_id,
            final_score,
            status: "SENT",
            observations,
            is_locked: true,
          });
        })
      );

      const updatedGrades = await gradeService.get();
      manager.setState({ gradesList: updatedGrades });
      setShowConfirmModal(false);
    } catch (error) {
      console.error("Error al registrar notas oficialmente:", error);
    } finally {
      setSaving(false);
    }
  };

  const allSent = useMemo(() => {
    const groupGrades = state.gradesList.filter((g) => {
      const studentEnrollment = groupStudents.some(
        (s) => s.enrollment?.subjects?.some((sub: any) => sub.enrollment_id === g.enrollment_id)
      );
      if (!studentEnrollment) return false;
      
      const { evaluationId } = gradeService.decodeObservations(g.observations);
      return groupEvaluations.some((e) => e.id === evaluationId);
    });

    if (groupGrades.length === 0) return false;
    return groupGrades.every((g) => g.status === "SENT");
  }, [groupStudents, groupEvaluations, state.gradesList]);

  return {
    manager,
    saving,
    showConfirmModal,
    setShowConfirmModal,
    groupEvaluations,
    groupStudents,
    rows,
    stats,
    missingGradesCount,
    columns,
    summaryRow,
    handleConfirmOfficial,
    allSent,
    isSemesterActive
  };
};
