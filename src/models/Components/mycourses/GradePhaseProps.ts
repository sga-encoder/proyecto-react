import { useGradeManager } from "../../../hooks/mycourses/useGradeManager";

export interface GradePhaseProps {
  manager: ReturnType<typeof useGradeManager>;
}
