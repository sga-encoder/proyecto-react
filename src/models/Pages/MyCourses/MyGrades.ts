export interface MyGradesState {
  loading: boolean;
  myGroups: any[];
  evaluations: any[];
  grades: any[];
  selectedGroupId: string;
  selectedEvaluationId: string;
  gradeDetail: any | null;
}
