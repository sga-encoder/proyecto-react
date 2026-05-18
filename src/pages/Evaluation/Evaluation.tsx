import PageMeta from "../../components/common/PageMeta";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import FilterSection from "../../components/form/composite/FilterSection";
import TableComponent from "../../components/tables/TableComponent";
import CrudModals from "../../components/common/CrudModals";
import CreateUpdateEvaluationModal from "../../components/modal/evaluation/CreateUpdateEvaluationModal";
import Box from "../../components/ui/layout/Box";
import Stack from "../../components/ui/layout/Stack";
import Surface from "../../components/ui/layout/Surface";
import AssignmentSummary from "../../components/layout/AssignmentSummary";
import EvaluationFilters from "../../components/evaluation/EvaluationFilters";
import { useEvaluationPage } from "../../hooks/evaluation/useEvaluationPage";

export default function EvaluationEvaluation() {
  const {
    state,
    dispatch,
    createModal,
    filteredData,
    filters,
    rubrics,
    selectedGroup,
    loading,
    fetchData,
    handleSave,
    confirmStatusChange,
    handleFilterChange,
    handleClear,
    columns,
    actions,
    filterFields,
    pageActions,
    crudModalIcon,
    renderItemInfo,
    evaluationsForSelectedGroup,
    entityNameEvaluation,
  } = useEvaluationPage();

  const handleFilteredData = (data: any) => {
    dispatch({ type: "SET_FILTERED_DATA", payload: data });
  };

  const handleSearch = (query: string) => {
    dispatch({ type: "SET_FILTER", field: "search", value: query });
  };

  return (
    <Box>
      <PageMeta title={`Gestión de ${entityNameEvaluation}`} description={`Página de gestión de ${entityNameEvaluation}`} />
      <PageBreadcrumb pageTitle={`Gestión De ${entityNameEvaluation}`} />

      <Stack spacing={6}>
        <EvaluationFilters state={state} dispatch={dispatch} />

        {selectedGroup && (
          <Surface variant="card">
            <AssignmentSummary
              stats={[
                { label: "Evaluaciones Creadas", value: evaluationsForSelectedGroup.length, type: "stat", variant: "blue" },
                { 
                  label: "Porcentaje Total", 
                  value: `${evaluationsForSelectedGroup.reduce((acc, e) => acc + (Number(e.weight) || 0), 0)}% / 100%`, 
                  type: "stat", 
                  variant: evaluationsForSelectedGroup.reduce((acc, e) => acc + (Number(e.weight) || 0), 0) >= 100 ? "success" : "warning" 
                },
                { 
                  label: "Porcentaje Restante", 
                  value: `${100 - evaluationsForSelectedGroup.reduce((acc, e) => acc + (Number(e.weight) || 0), 0)}%`, 
                  type: "stat", 
                  variant: 100 - evaluationsForSelectedGroup.reduce((acc, e) => acc + (Number(e.weight) || 0), 0) === 0 ? "success" : "error" 
                }
              ]}
            />

            <FilterSection
              data={evaluationsForSelectedGroup}
              onFilteredData={handleFilteredData}
              searchFields={["name"]}
              searchPlaceholder={`Buscar ${entityNameEvaluation}...`}
              onSearch={handleSearch}
              filterFields={filterFields}
              filterValues={filters}
              onFilterChange={handleFilterChange}
              onClear={handleClear}
              actions={pageActions}
            />

            <Surface variant="cardBody">
              <Stack spacing={6}>
                <TableComponent 
                  columns={columns} 
                  data={filteredData.filter(e => e.group_id === selectedGroup)} 
                  actions={actions} 
                  pagination={true}
                />
              </Stack>
            </Surface>
          </Surface>
        )}
      </Stack>

      {/* Modals are always rendered but hidden */}
      <CreateUpdateEvaluationModal
        isOpen={createModal.isOpen}
        onClose={() => dispatch({ type: "CLOSE_CREATE_MODAL" })}
        onSuccess={fetchData}
        onSave={handleSave}
        data={createModal.selectedItem}
        evaluations={evaluationsForSelectedGroup}
        rubrics={rubrics.filter((r) => (r.is_public && !r.is_archived) || r.id === createModal.selectedItem?.rubric_id)}
        loading={loading}
      />

      <CrudModals
        state={state}
        dispatch={dispatch}
        entityName={entityNameEvaluation}
        onConfirmStatus={confirmStatusChange}
        icon={crudModalIcon}
        renderItemInfo={renderItemInfo}
      />
    </Box>
  );
}
