import { StudyPlan } from "../../models/Pages/Academic/StudyPlan";
import { Subject } from "../../models/Pages/Academic/Subject";
import { ActionConfig } from "../../models/Components/common/ActionButton";
import { ColumnConfig } from "../../models/Components/tables/TableComponent";
import { PlusIcon, PencilIcon, TrashBinIcon } from "../../icons";
import { Icon } from "../../components/ui/Icon";

export const getColumnsSubject = (): ColumnConfig[] => [
    { label: "Código", key: "code", type: "text" },
    { label: "Nombre", key: "name", type: "text" },
    { label: "Creditos", key: "credits", type: "text" },
];

export const getColumnsStudyPlan = (subjects: Subject[]): ColumnConfig[] => [
    { label: "Semestre Sugerido", key: "suggested_semester", type: "text" },
    { label: "Código", key: "code", type: "text",
        render: (row: StudyPlan['subject'][number]) => {
            const subject = subjects.find((s) => s.id === row.id);
            return subject ? subject.code : "N/A";
        }
    },
    { label: "Asignatura", key: "subjectName", type: "text",
        render: (row: StudyPlan['subject'][number]) => {
            const subject = subjects.find((s) => s.id === row.id);
            return subject ? subject.name : "N/A";
        }
    },
    {
        label: "Créditos", key: "credits", type: "text",
        render: (row: StudyPlan['subject'][number]) => {
            const subject = subjects.find((s) => s.id === row.id);
            return subject ? subject.credits : "N/A";
        }
    },
];

export const getActionsSubject = (onAdd: (subject: Subject) => void): ActionConfig<Subject>[] => [
    {
        name: "Agregar",
        icon: <Icon icon={PlusIcon} size={4} />,
        onAction: (row) => onAdd(row),
    },
];

export const getActionsStudyPlan = (
    onEdit: (item: StudyPlan['subject'][number]) => void,
    onDelete: (item: StudyPlan['subject'][number]) => void
): ActionConfig<StudyPlan['subject'][number]>[] => [
    {
        name: "Editar",
        icon: <Icon icon={PencilIcon} size={4} />,
        onAction: (row) => onEdit(row),
    },
    {
        name: "Eliminar",
        icon: <Icon icon={TrashBinIcon} size={4} />,
        onAction: (row) => onDelete(row),
    }
];
