import { Evaluation } from "../../Pages/Evaluation/Evaluation";
import { StudentWithAllData } from "../../Pages/Management/Users/Student";
import { Rubric } from "../../Pages/Rubric/Rubric";

export interface GradeManagerState {
  subjects: any[];
  groups: any[];
  evaluations: Evaluation[];
  students: StudentWithAllData[];
  rubrics: Rubric[];
  gradesList: any[];
  semesters?: any[];

  selectedSubject: string;
  selectedGroup: string;
  selectedEvaluationId: string;
  selectedStudent: StudentWithAllData | null;

  loading: boolean;
  saving: boolean;
  detailedRubric: any | null;

  gradeId: string;
  gradeStatus: string;
  gradeObservations: string;
  selectedScales: Record<string, string>;
  gradeComments: Record<string, string>;
  gradeIsLocked: boolean;
}
