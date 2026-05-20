import PageMeta from "../../components/common/PageMeta";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import Surface from "../../components/ui/layout/Surface";
import Box from "../../components/ui/layout/Box";
import Stack from "../../components/ui/layout/Stack";
import Text from "../../components/ui/typography/Text";

import { useMemo, useEffect } from "react";
import { useGradeManager } from "../../hooks/mycourses/useGradeManager";
import { Scope } from "../../models/context/KeyboardContext";
import { useKeyboardContext } from "../../context/KeyboardContext";
import { useKeyboard } from "../../hooks/useKeyboard";

import { SubjectFilterPhase } from "../../components/mycourses/SubjectFilterPhase";
import { EvaluationSelectionPhase } from "../../components/mycourses/EvaluationSelectionPhase";
import { StudentListPhase } from "../../components/mycourses/StudentListPhase";
import { GradeSheetPhase } from "../../components/mycourses/GradeSheetPhase";

export default function MyCoursesGrade() {
  const manager = useGradeManager();
  const { setScope, activeScope } = useKeyboardContext();

  // Determinar qué fases están activas según el estado actual
  const activePhases = useMemo(() => {
    const scopes: Scope[] = ["phase-1"];
    if (manager.state.selectedGroup) scopes.push("phase-2");
    if (manager.state.selectedEvaluationId) scopes.push("phase-3");
    if (manager.state.selectedStudent) scopes.push("phase-4");
    return scopes;
  }, [manager.state]);

  // Si activeScope no está en las fases activas (por ejemplo al reinicializar), resetear a phase-1
  useEffect(() => {
    if (activeScope && activeScope.startsWith("phase-") && !activePhases.includes(activeScope)) {
      setScope("phase-1");
    }
  }, [activePhases, activeScope, setScope]);

  const verticalShortcuts = useMemo(() => {
    const sc: Record<string, any> = {
      "focus-prev-phase": {
        key: "ArrowUp",
        shift: true,
        description: "Enfocar fase anterior",
        scope: "global" as const,
        handler: () => {
          const currentIndex = activePhases.indexOf(activeScope);
          if (currentIndex > 0) setScope(activePhases[currentIndex - 1]);
        }
      },
      "focus-next-phase": {
        key: "ArrowDown",
        shift: true,
        description: "Enfocar fase siguiente",
        scope: "global" as const,
        handler: () => {
          const currentIndex = activePhases.indexOf(activeScope);
          if (currentIndex >= 0 && currentIndex < activePhases.length - 1) {
             setScope(activePhases[currentIndex + 1]);
          } else if (currentIndex === -1 && activePhases.length > 0) {
             setScope(activePhases[0]);
          }
        }
      }
    };

    activePhases.forEach((phase, idx) => {
        sc[`focus-direct-${phase}`] = {
            key: String(idx + 1),
            shift: true,
            description: `Ir a Fase ${idx + 1}`,
            scope: "global" as const,
            handler: () => setScope(phase)
        };
    });

    return sc;
  }, [activeScope, activePhases, setScope]);

  useKeyboard({ shortcuts: verticalShortcuts });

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
          <SubjectFilterPhase manager={manager} shortcutScope="phase-1" />
          
          {/* FASE 2: Selección de Módulo Evaluativo */}
          <EvaluationSelectionPhase manager={manager} shortcutScope="phase-2" />
          
          {/* FASE 3: Tabla de Estudiantes */}
          <StudentListPhase manager={manager} shortcutScope="phase-3" />
          
          {/* FASE 4: Ficha Interactiva de Calificación */}
          <GradeSheetPhase manager={manager} shortcutScope="phase-4" />
        </Stack>
      )}
    </Box>
  );
}
