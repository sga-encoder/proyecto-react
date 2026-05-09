export interface ParsedStudyPlanName {
  displayName: string;
  status: 'public' | 'draft' | 'private';
  version: {
    major: number;
    minor: number;
  };
}
