/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import PageBreadcrumb from "../common/PageBreadCrumb";
import PageMeta from "../common/PageMeta";
import TableComponent, { ColumnConfig, ActionConfig } from "../tables/TableComponent";
import FilterSection, { FilterFieldConfig, FilterActionConfig } from "../form/composite/FilterSection";
import CrudModals from "../common/CrudModals";
import { useFilter } from "../../hooks/useFilter";

interface CrudPageLayoutProps {
  // Metadatos de la página
  title: string;
  description?: string;
  breadcrumb: string;

  // Estado del reducer
  state: any;
  dispatch: React.Dispatch<any>;

  // Tabla
  columns: ColumnConfig[];
  actions: ActionConfig[];

  // Filtros
  searchFields?: (string | ((item: any) => string))[];
  searchPlaceholder?: string;
  searchShortcutKey?: string;
  filterFields?: FilterFieldConfig[];
  clearShortcutKey?: string;
  pageActions?: FilterActionConfig[];

  // Modal de Crear/Editar
  createModal: React.ReactNode;

  // CrudModals (Estado + Eliminar)
  entityName: string;
  onConfirmStatus: () => void;
  onConfirmDelete?: () => void;
  crudModalIcon?: (item: any) => React.ReactNode;
  renderItemInfo?: (item: any) => React.ReactNode;
}

/**
 * Layout reutilizable para páginas CRUD estándar.
 * Orquesta: PageMeta, PageBreadcrumb, FilterSection, Table, CreateModal y CrudModals.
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
    <div>
      <PageMeta title={title} description={description ?? ""} />
      <PageBreadcrumb pageTitle={breadcrumb} />

      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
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

        <div className="p-4 sm:p-6">
          <div className="space-y-6">
            <TableComponent columns={columns} data={filteredData} actions={actions} />
          </div>
        </div>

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
      </div>
    </div>
  );
};

export default CrudPageLayout;
