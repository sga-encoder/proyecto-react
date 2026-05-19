import PageMeta from "../../components/common/PageMeta";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import Surface from "../../components/ui/layout/Surface";
import Box from "../../components/ui/layout/Box";
import Stack from "../../components/ui/layout/Stack";
import Text from "../../components/ui/typography/Text";
import Heading from "../../components/ui/typography/Heading";
import Flex from "../../components/ui/layout/Flex";

import { SubjectFilterPhase } from "../../components/mycourses/SubjectFilterPhase";
import TableComponent from "../../components/tables/TableComponent";
import AssignmentSummary from "../../components/layout/AssignmentSummary";
import { useFinalGrades } from "../../hooks/mycourses/useFinalGrades";
import Modal from "../../components/ui/modal/index";
import Button from "../../components/ui/button/Button";

export default function MyCoursesFinalGrades() {
  const {
    manager,
    saving,
    showConfirmModal,
    setShowConfirmModal,
    rows,
    stats,
    missingGradesCount,
    columns,
    summaryRow,
    handleConfirmOfficial,
    allSent,
    isSemesterActive
  } = useFinalGrades();

  const { state } = manager;

  return (
    <Box>
      <PageMeta title="Notas Finales" description="Planilla de calificaciones consolidadas y cierre oficial de actas" />
      <PageBreadcrumb pageTitle="Notas Finales" />

      {state.loading ? (
        <Surface variant="card" className="p-8 flex justify-center items-center">
          <Text color="gray-500">Cargando dependencias y asignaturas...</Text>
        </Surface>
      ) : (
        <Stack spacing={6}>
          <SubjectFilterPhase manager={manager} />

          {state.selectedGroup && !isSemesterActive && (
            <div className="p-4 bg-error-50 dark:bg-error-950/20 border border-error-200 dark:border-error-900 rounded-xl flex items-center gap-3">
              <span className="text-error-600 dark:text-error-400 font-bold">⚠️</span>
              <Text size="sm" className="text-error-800 dark:text-error-300 font-semibold">
                El semestre al que pertenece este grupo ya se encuentra cerrado. No se permite la confirmación de notas oficiales ni la edición de calificaciones.
              </Text>
            </div>
          )}

          {state.selectedGroup && (
            <>
              {stats.length > 0 && (
                <AssignmentSummary stats={stats} />
              )}

              <Surface variant="card" className="p-6">
                <Stack spacing={4}>
                  <Flex align="center" justify="between">
                    <Box>
                      <Heading level={4} className="text-gray-900 dark:text-white">Planilla de Consolidado Final</Heading>
                      <Text size="sm" color="gray-500">Vista consolidada del semestre actual con promedios grupales</Text>
                    </Box>
                    <Button
                      variant={allSent ? "success" : "primary"}
                      disabled={saving || allSent || !isSemesterActive}
                      onClick={() => setShowConfirmModal(true)}
                    >
                      {allSent ? "Registro Oficial Confirmado" : "Confirmar Registro Oficial"}
                    </Button>
                  </Flex>

                  {rows.length === 0 ? (
                    <Box className="py-8 flex justify-center items-center">
                      <Text color="gray-500">No hay estudiantes matriculados en este grupo.</Text>
                    </Box>
                  ) : (
                    <TableComponent
                      data={rows}
                      columns={columns}
                      summaryRow={summaryRow}
                      pagination={false}
                    />
                  )}
                </Stack>
              </Surface>
            </>
          )}
        </Stack>
      )}

      {/* Confirmation Modal */}
      <Modal isOpen={showConfirmModal} onClose={() => setShowConfirmModal(false)} size="md" className="p-6">
        <Stack spacing={4}>
          <Heading level={4} className="text-gray-900 dark:text-white">¿Confirmar Registro Oficial?</Heading>
          <Text size="sm" color="gray-500">
            Esta acción consolidará las notas definitivas para todos los estudiantes. Todas las calificaciones del grupo pasarán al estado oficial <strong>ENVIADO (SENT)</strong> y se bloquearán de forma permanente.
          </Text>
          {missingGradesCount > 0 && (
            <div className="p-3 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900 rounded-lg">
              <Text size="sm" className="text-amber-800 dark:text-amber-300 font-medium">
                ⚠️ Advertencia: Existen {missingGradesCount} estudiantes con calificaciones parciales incompletas. El cálculo se realizará con las notas parciales existentes. ¿Desea continuar de todos modos?
              </Text>
            </div>
          )}
          <Flex align="center" justify="end" gap={3} className="mt-4">
            <Button variant="outline" onClick={() => setShowConfirmModal(false)} disabled={saving}>
              Cancelar
            </Button>
            <Button variant="primary" onClick={handleConfirmOfficial} disabled={saving}>
              {saving ? "Confirmando..." : "Confirmar Cierre"}
            </Button>
          </Flex>
        </Stack>
      </Modal>
    </Box>
  );
}