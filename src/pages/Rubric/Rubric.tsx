import { useMemo } from "react";
import { useRubricPage } from "../../hooks/rubric/useRubricPage";
import CreateUpdateRubricModal from "../../components/modal/rubric/CreateUpdateRubricModal";
import CreateUpdateCriterionModal from "../../components/modal/rubric/CreateUpdateCriterionModal";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import Surface from "../../components/ui/layout/Surface";
import Box from "../../components/ui/layout/Box";
import Stack from "../../components/ui/layout/Stack";
import { RubricFilters } from "../../components/rubric/RubricFilters";
import CrudModals from "../../components/common/CrudModals";
import TableComponent from "../../components/tables/TableComponent";
import FilterSection from "../../components/form/composite/FilterSection";
import { Icon } from "../../components/ui/Icon";
import { PlusIcon } from "../../icons";
import {
  getCrudModalIconRubric,
  getRenderItemInfoRubric,
  getColumnsCriterion,
  getActionsCriterion,
} from "../../constants/rubric/rubricConfig";
import { ActionConfig } from "../../models/Components/common/ActionButton";
import AssignmentSummary from "../../components/layout/AssignmentSummary";

export default function RubricPage() {
  const {
    // Rubric
    rubricState,
    rubricDispatch,
    rubricCreateModal,
    rubrics,
    fetchRubrics,
    handleCreateRubric,
    handleUpdateRubric,
    confirmStatusChange,
    handleSaveRubric,
    handleArchive,
    handlePublish,
    // Selection
    selectedRubricId,
    selectedRubric,
    handleSelectRubric,
    // Criterion
    criterionState,
    criterionDispatch,
    criterionCreateModal,
    criteria,
    fetchCriteria,
    handleCreateCriterion,
    handleUpdateCriterion,
    handleDeleteCriterion,
    confirmDeleteCriterion,
    handleSaveCriterion,
    // Stats
    totalWeight,
    remainingWeight,
    weightVariant,
    remainingVariant,
    // Names
    entityNameRubric,
    entityNameCriterion,
  } = useRubricPage();

  const crudModalIcon = useMemo(() => getCrudModalIconRubric, []);
  const renderItemInfo = useMemo(() => getRenderItemInfoRubric, []);

  const criterionColumns = useMemo(() => getColumnsCriterion(), []);
  const criterionActions = useMemo<ActionConfig[]>(
    () => getActionsCriterion(handleUpdateCriterion, handleDeleteCriterion),
    [handleUpdateCriterion, handleDeleteCriterion]
  );
  const criterionPageActions = useMemo(
    () => [
      {
        name: `Agregar ${entityNameCriterion}`,
        variant: "primary" as const,
        icon: <Icon icon={PlusIcon} size={4} />,
        onAction: handleCreateCriterion,
        shortcut: "C",
      },
    ],
    [handleCreateCriterion, entityNameCriterion]
  );

  return (
    <Box>
      <PageMeta title={`Gestión de ${entityNameRubric}s`} description="Administra las rúbricas del sistema" />
      <PageBreadcrumb pageTitle={`Gestión de ${entityNameRubric}s`} />

      <Stack spacing={6}>
        {/* ─ Tabla de rúbricas ─ */}
        <Surface variant="card">
          <RubricFilters
            rubrics={rubrics}
            selectedRubricId={selectedRubricId}
            onSelectRubric={handleSelectRubric}
            onCreateRubric={handleCreateRubric}
            onEditRubric={handleUpdateRubric}
            onArchiveRubric={handleArchive}
            onPublishRubric={handlePublish}
          />

          <CreateUpdateRubricModal
            isOpen={rubricCreateModal.isOpen}
            onClose={() => rubricDispatch({ type: "CLOSE_CREATE_MODAL" })}
            onSuccess={fetchRubrics}
            onSave={handleSaveRubric}
            data={rubricCreateModal.selectedItem}
          />

          <CrudModals
            state={rubricState}
            dispatch={rubricDispatch}
            entityName={entityNameRubric}
            onConfirmStatus={confirmStatusChange}
            icon={crudModalIcon}
            renderItemInfo={renderItemInfo}
          />
        </Surface>

        {/* ─ Tabla de criterios (solo si hay rúbrica seleccionada) ─ */}
        {selectedRubric && (
          <Surface variant="card">
            <AssignmentSummary
              stats={[
                { label: "Criterios Creados", value: criteria.length, type: "stat", variant: "blue" },
                { label: "Porcentaje Total", value: `${totalWeight}% / 100%`, type: "stat", variant: weightVariant },
                { label: "Porcentaje Restante", value: `${remainingWeight}%`, type: "stat", variant: remainingVariant },
                { label: "Rúbrica Seleccionada", value: selectedRubric.title, hideOnMobile: true },
              ]}
            />

            <FilterSection
              id="criterion-filters"
              searchFields={["name", "description"]}
              searchPlaceholder={`Buscar criterio en "${selectedRubric.title}"...`}
              data={criteria}
              onFilteredData={(filtered) =>
                criterionDispatch({ type: "SET_FILTERED_DATA", payload: filtered })
              }
              filterValues={criterionState.filters}
              onFilterChange={() => {}}
              onSearch={(val) =>
                criterionDispatch({ type: "SET_FILTER", field: "search", value: val })
              }
              actions={criterionPageActions}
            />

            <Surface variant="cardBody">
              <TableComponent
                columns={criterionColumns}
                data={
                  criterionState.filteredData.length > 0 || criterionState.filters.search
                    ? criterionState.filteredData
                    : criteria
                }
                actions={criterionActions}
                pagination={true}
              />
            </Surface>

            <CreateUpdateCriterionModal
              isOpen={criterionCreateModal.isOpen}
              onClose={() => criterionDispatch({ type: "CLOSE_CREATE_MODAL" })}
              onSuccess={fetchCriteria}
              onSave={handleSaveCriterion}
              data={criterionCreateModal.selectedItem}
              rubricId={selectedRubricId}
              criteria={criteria}
            />

            <CrudModals
              state={criterionState}
              dispatch={criterionDispatch}
              entityName={entityNameCriterion}
              onConfirmStatus={() => {}}
              onConfirmDelete={confirmDeleteCriterion}
            />
          </Surface>
        )}
      </Stack>
    </Box>
  );
}
