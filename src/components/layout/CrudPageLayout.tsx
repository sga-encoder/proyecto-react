import React from "react";
import PageBreadcrumb from "../common/PageBreadCrumb";
import PageMeta from "../common/PageMeta";
import TableComponent from "../tables/TableComponent";
import FilterSection from "../form/composite/FilterSection";
import CrudModals from "../common/CrudModals";

import { useFilter } from "../../hooks/useFilter";
import { CrudPageLayoutProps } from "../../models/Components/layout/CrudPageLayout";
import Box from "../ui/layout/Box";
import Stack from "../ui/layout/Stack";
import Surface from "../ui/layout/Surface";

/**
 * Layout reutilizable para páginas CRUD estándar.
 * Orquesta: PageMeta, PageBreadcrumb, FilterSection, Table, CreateModal y CrudModals.
 * Refactorizado con la Opción B: Utiliza Surface para la tarjeta visual.
 */
const CrudPageLayout: React.FC<CrudPageLayoutProps> = ({
  title,
  description,
  breadcrumb,
  state,
  dispatch,
  columns,
  actions,
  searchFields = [],
  searchPlaceholder = "Buscar...",
  searchShortcutKey = "F",
  filterFields = [],
  clearShortcutKey = "L",
  pageActions = [],
  createModal,
  entityName,
  onConfirmStatus,
  onConfirmDelete,
  crudModalIcon,
  renderItemInfo,
}) => {
  const { filteredData, filters } = state;

  // Usar el hook useFilter para manejar la lógica de filtrado
  const { handleFilteredData, handleSearch, handleFilterChange, handleClear } = useFilter({ dispatch });

  return (
    <Box>
      <PageMeta title={title} description={description ?? ""} />
      <PageBreadcrumb pageTitle={breadcrumb} />

      <Surface variant="card">
        <FilterSection
          data={state.data}
          onFilteredData={handleFilteredData}
          searchFields={searchFields}
          searchPlaceholder={searchPlaceholder}
          onSearch={handleSearch}
          searchShortcutKey={searchShortcutKey}
          filterFields={filterFields}
          filterValues={filters}
          onFilterChange={handleFilterChange}
          onClear={handleClear}
          clearShortcutKey={clearShortcutKey}
          actions={pageActions}
        />

        <Surface variant="cardBody">
          <Stack spacing={6}>
            <TableComponent columns={columns} data={filteredData} actions={actions} pagination={true}/>
          </Stack>
        </Surface>

        {createModal}

        <CrudModals
          state={state}
          dispatch={dispatch}
          entityName={entityName}
          onConfirmStatus={onConfirmStatus}
          onConfirmDelete={onConfirmDelete}
          icon={crudModalIcon}
          renderItemInfo={renderItemInfo}
        />


      </Surface>
    </Box>
  );
};

export default CrudPageLayout;
