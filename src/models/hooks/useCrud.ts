export interface CrudOptions {
  service: any;
  dispatch: any;
  state: any;
  entityName?: string;
  onLoad?: boolean;
  customFetch?: () => Promise<void>;
  transformUpdateData?: (item: any) => any;
}
