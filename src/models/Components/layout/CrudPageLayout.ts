import React from "react";
import { ColumnConfig } from "../tables/TableComponent";
import { ActionConfig } from "../common/ActionButton";
import { FilterFieldConfig, FilterActionConfig } from "../form/composite/FilterSection";

export interface CrudPageLayoutProps {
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
