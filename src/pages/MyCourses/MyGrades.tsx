
import PageMeta from "../../components/common/PageMeta";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import Box from "../../components/ui/layout/Box";
import Stack from "../../components/ui/layout/Stack";
import Surface from "../../components/ui/layout/Surface";
import Text from "../../components/ui/typography/Text";
import { useMyGrades } from "../../hooks/mycourses/useMyGrades";
import { MyGradesSummaryPhase } from "../../components/student/mygrades/MyGradesSummaryPhase";
import { MyGradesGroupPhase } from "../../components/student/mygrades/MyGradesGroupPhase";
import { MyGradesEvaluationPhase } from "../../components/student/mygrades/MyGradesEvaluationPhase";
import { MyGradesDetailPhase } from "../../components/student/mygrades/MyGradesDetailPhase";

// ── Page ────────────────────────────────────────────────────────────────────

export default function MyGrades() {
  const manager = useMyGrades();

  if (manager.state.loading) {
    return (
      <Box>
        <PageMeta title="Mis Notas" description="Consulta tus notas por evaluación" />
        <PageBreadcrumb pageTitle="Mis Notas" />
        <Surface variant="card" className="p-10 text-center">
          <Text color="gray-400">Cargando tus grupos y notas...</Text>
        </Surface>
      </Box>
    );
  }

  return (
    <Box>
      <PageMeta title="Mis Notas" description="Consulta tus notas por evaluación" />
      <PageBreadcrumb pageTitle="Mis Notas" />

      <Stack spacing={5}>
        {/* ── Summary table: all subjects ──────────────────────── */}
        <MyGradesSummaryPhase manager={manager} />

        {/* ── Step 1: Group selector ─────────────────────────────── */}
        <MyGradesGroupPhase manager={manager} />

        {/* ── Step 2: Evaluations with grades ───────────────────── */}
        <MyGradesEvaluationPhase manager={manager} />

        {/* ── Step 3: Criterion-level grade detail ───────────────── */}
        <MyGradesDetailPhase manager={manager} />
      </Stack>
    </Box>
  );
}
