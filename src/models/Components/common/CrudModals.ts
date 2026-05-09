export interface CrudModalsProps {
  state: any;
  dispatch: any;
  entityName: string;
  onConfirmStatus: () => void;
  onConfirmDelete?: () => void;
  renderItemInfo?: (item: any) => React.ReactNode;
  icon?: (item: any) => React.ReactNode;
}