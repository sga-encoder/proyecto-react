import PageMeta from "../../components/common/PageMeta";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import Surface from "../../components/ui/layout/Surface";
import Box from "../../components/ui/layout/Box";
import Stack from "../../components/ui/layout/Stack";
import Text from "../../components/ui/typography/Text";

import { useGradeManager } from "../../hooks/mycourses/useGradeManager";
import { SubjectFilterPhase } from "../../components/mycourses/SubjectFilterPhase";
import { EvaluationSelectionPhase } from "../../components/mycourses/EvaluationSelectionPhase";
import { StudentListPhase } from "../../components/mycourses/StudentListPhase";
import { GradeSheetPhase } from "../../components/mycourses/GradeSheetPhase";

export default function MyCoursesGrade() {
  const manager = useGradeManager();

  return (
    <Box>
      <PageMeta title="Gestión de Calificaciones" description="Módulo de evaluación y calificación de estudiantes por rúbricas" />
      <PageBreadcrumb pageTitle="Gestión de Calificaciones" />

      {manager.state.loading ? (
        <Surface variant="card" className="p-8 flex justify-center items-center">
          <Text color="gray-500">Cargando dependencias y asignaturas...</Text>
        </Surface>
      ) : (
        <Stack spacing={6}>
          {/* FASE 1: Filtro de Asignatura y Grupo */}
          <SubjectFilterPhase manager={manager} />
          
          {/* FASE 2: Selección de Módulo Evaluativo */}
          <EvaluationSelectionPhase manager={manager} />
          
          {/* FASE 3: Tabla de Estudiantes */}
          <StudentListPhase manager={manager} />
          
          {/* FASE 4: Ficha Interactiva de Calificación */}
          <GradeSheetPhase manager={manager} />
        </Stack>
      )}
    </Box>
  );
}
