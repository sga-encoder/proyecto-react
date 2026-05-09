export interface UseStudyPlanActionsProps {
  state: any;
  dispatch: React.Dispatch<any>;
  selectors: any;
}

export interface PublishedPlanWarningContext {
  action: 'add' | 'remove' | null;
  data: any;
}
