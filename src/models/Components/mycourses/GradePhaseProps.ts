import { useGradeManager } from "../../../hooks/mycourses/useGradeManager";
import { Scope } from "../../context/KeyboardContext";

export interface GradePhaseProps {
  manager: ReturnType<typeof useGradeManager>;
  shortcutScope?: Scope;
}
