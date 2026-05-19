export interface SeeRubricState {
  loading: boolean;
  myGroups: any[];
  evaluations: any[];
  selectedGroupId: string;
  selectedEvaluationId: string;
  detailedRubric: any | null;
}
