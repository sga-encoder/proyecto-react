import React, { useMemo } from "react";
import { useCriterionScalesManager } from "../../hooks/rubric/useCriterionScalesManager";
import { getColumnsScale, getActionsScale } from "../../constants/rubric/rubricConfig";
import { CriterionScalesManagerProps } from "../../models/Pages/Rubric/CriterionScalesManager";
import TableComponent from "../tables/TableComponent";
import Button from "../ui/button/Button";
import Box from "../ui/layout/Box";
import Stack from "../ui/layout/Stack";
import Flex from "../ui/layout/Flex";
import Text from "../ui/typography/Text";
import Heading from "../ui/typography/Heading";
import { Icon } from "../ui/Icon";
import { PlusIcon } from "../../icons";
import CreateUpdateModal from "../modal/CreateUpdateModal";
import CreateUpdateScaleForm from "../form/rubric/CreateUpdateScaleForm";
import Select from "../ui/form/Select";
import SaveTemplateModal from "../modal/rubric/SaveTemplateModal";

/**
 * Gestiona visualmente las escalas de calificación dentro del formulario de un criterio.
 * Toda la lógica y el estado viven en useCriterionScalesManager.
 */
export const CriterionScalesManager: React.FC<CriterionScalesManagerProps> = ({ type }) => {
  const {
    scalesList,
    templates,
    selectedTemplateId,
    loading,
    savingTemplate,
    feedbackMsg,
    isScaleModalOpen,
    editingScale,
    isNamingModalOpen,
    handleTemplateChange,
    handleSaveAsTemplate,
    handleConfirmSaveAsTemplate,
    handleCancelNamingModal,
    handleAddScale,
    handleEditScale,
    handleDeleteScale,
    handleSaveScale,
    handleCloseScaleModal,
  } = useCriterionScalesManager(type);

  const columns = useMemo(() => getColumnsScale(), []);
  const actions = useMemo(
    () => getActionsScale(handleEditScale, handleDeleteScale),
    [handleEditScale, handleDeleteScale]
  );

  return (
    <Box w="full">
      <Stack spacing={5}>
        {/* Selector de plantilla en modo predeterminado */}
        {type === "default" && templates.length > 0 && (
          <Box mb={2}>
            <Select
              label="Seleccionar Plantilla de Escala"
              placeholder="Seleccione una plantilla"
              options={templates.map((t) => ({
                label: t.teacherId === "global" ? `${t.name} (Global)` : `${t.name} (Personal)`,
                value: t.id,
              }))}
              value={selectedTemplateId}
              onChange={handleTemplateChange}
            />
          </Box>
        )}

        <Flex justify="between" align="center">
          <Heading level={4} size="sm" weight="medium">
            {type === "default" ? "Niveles de la Escala Seleccionada" : "Escalas Personalizadas"}
          </Heading>
          {type === "custom" && (
            <Flex gap={3}>
              <Button
                variant="outline"
                size="sm"
                onClick={handleSaveAsTemplate}
                disabled={savingTemplate || scalesList.length === 0}
              >
                💾 {savingTemplate ? "Guardando..." : "Guardar como Plantilla"}
              </Button>
              <Button variant="outline" size="sm" onClick={handleAddScale}>
                <Icon icon={PlusIcon} size={4} />
                Agregar Escala
              </Button>
            </Flex>
          )}
        </Flex>

        {feedbackMsg && (
          <Box p={3} rounded="md" bg="success-50" darkBg="success-950/20">
            <Text color="success" size="sm" weight="medium">
              {feedbackMsg}
            </Text>
          </Box>
        )}

        {scalesList.length < 2 && (
          <Box p={3} rounded="md" bg="red-50" darkBg="red-950/20" className="border border-red-200 dark:border-red-900/30">
            <Text className="text-red-600 dark:text-red-400" size="sm" weight="medium">
              ⚠️ Debe haber mínimo dos escalas de calificación para poder guardar el criterio.
            </Text>
          </Box>
        )}

        {scalesList.length > 5 && (
          <Box p={3} rounded="md" bg="red-50" darkBg="red-950/20" className="border border-red-200 dark:border-red-900/30">
            <Text className="text-red-600 dark:text-red-400" size="sm" weight="medium">
              ⚠️ No puede haber más de cinco escalas de calificación. Elimina alguna antes de continuar.
            </Text>
          </Box>
        )}
        {loading ? (
          <Text color="muted" align="center" className="py-8">
            Cargando escalas...
          </Text>
        ) : (
          <Box border rounded="lg" overflow="hidden" darkBorder="gray-800">
            <TableComponent
              columns={columns}
              data={scalesList}
              actions={type === "custom" ? actions : undefined}
              pagination={false}
            />
          </Box>
        )}
      </Stack>

      {/* Modal crear/editar escala individual */}
      <CreateUpdateModal
        isOpen={isScaleModalOpen}
        onClose={handleCloseScaleModal}
        onSave={handleSaveScale}
        data={editingScale}
        FormComponent={CreateUpdateScaleForm}
        size="md"
      />

      {/* Modal para nombrar la nueva plantilla */}
      <SaveTemplateModal
        isOpen={isNamingModalOpen}
        onClose={handleCancelNamingModal}
        onSave={handleConfirmSaveAsTemplate}
      />
    </Box>
  );
};

export default CriterionScalesManager;
