export interface StudentGroupSelectedProps {
  row: any;
  currentGroupIndex?: number;
  totalGroups?: number;
  onClear: () => void;
  onResetState: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export interface StudentEvaluationSelectedProps {
  row: any;
  currentEvalIndex: number;
  totalEvaluations: number;
  onClear: () => void;
  onResetState: () => void;
  onPrev: () => void;
  onNext: () => void;
  statusLabel?: Record<string, { label: string; cls: string }>;
}

export interface CriterionDetailCardProps {
  criterion: any;
  idx: number;
  showGradeDetail?: boolean;
}

export interface SubjectSummaryTableProps {
  subjectSummary: any[];
}

export interface PhaseManagerProps {
  manager: any;
}
