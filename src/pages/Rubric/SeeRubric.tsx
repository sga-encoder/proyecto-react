
import PageMeta from "../../components/common/PageMeta";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import Box from "../../components/ui/layout/Box";
import Stack from "../../components/ui/layout/Stack";
import Surface from "../../components/ui/layout/Surface";
import Text from "../../components/ui/typography/Text";

import { useSeeRubric } from "../../hooks/rubric/useSeeRubric";
import { SeeRubricGroupPhase } from "../../components/student/seerubric/SeeRubricGroupPhase";
import { SeeRubricEvaluationPhase } from "../../components/student/seerubric/SeeRubricEvaluationPhase";
import { SeeRubricDetailPhase } from "../../components/student/seerubric/SeeRubricDetailPhase";

// ── Page ────────────────────────────────────────────────────────────────────

export default function SeeRubric() {
  const manager = useSeeRubric();

  if (manager.state.loading) {
    return (
      <Box>
        <PageMeta title="Mis Rúbricas" description="Consulta las rúbricas de tus evaluaciones" />
        <PageBreadcrumb pageTitle="Mis Rúbricas" />
        <Surface variant="card" className="p-10 text-center">
          <Text color="gray-400">Cargando tus grupos y evaluaciones...</Text>
        </Surface>
      </Box>
    );
  }

  return (
    <Box>
      <PageMeta title="Mis Rúbricas" description="Consulta las rúbricas de tus evaluaciones" />
      <PageBreadcrumb pageTitle="Mis Rúbricas" />

      <Stack spacing={5}>
        {/* ── Step 1: Group selector ───────────────────────────── */}
        <SeeRubricGroupPhase manager={manager} />

        {/* ── Step 2: Evaluation selector ─────────────────────────── */}
        <SeeRubricEvaluationPhase manager={manager} />

        {/* ── Step 3: Rubric criteria (read-only) ──────────────────── */}
        <SeeRubricDetailPhase manager={manager} />
      </Stack>
    </Box>
  );
}