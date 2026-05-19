import { Rubric } from "../../Pages/Rubric/Rubric";

export interface RubricFiltersProps {
    rubrics: Rubric[];
    selectedRubricId: string;
    onSelectRubric: (rubricId: string) => void;
    onCreateRubric: () => void;
    onEditRubric: (row: Rubric) => void;
    onArchiveRubric: (row: Rubric) => void;
    onPublishRubric: (row: Rubric) => void;
}
