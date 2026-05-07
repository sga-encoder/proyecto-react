import { StudyPlan } from "../../models/Academic/StudyPlan";
import { Subject } from "../../models/Academic/Subject";
import { ActionConfig, ColumnConfig } from "../../components/tables/TableComponent";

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

export const getActionsSubject = (onAdd: (subject: Subject) => void): ActionConfig[] => [
    {
        icon: <span className="material-icons">+</span>,
        onAction: (row: any) => onAdd(row as Subject),
    },
];

export const getActionsStudyPlan = (
    onEdit: (item: StudyPlan['subject'][number]) => void,
    onDelete: (item: StudyPlan['subject'][number]) => void
): ActionConfig[] => [
    {
        icon: <span className="material-icons">editar</span>,
        onAction: (row: any) => onEdit(row as StudyPlan['subject'][number]),
    },
    {
        icon: <span className="material-icons">delete</span>,
        onAction: (row: any) => onDelete(row as StudyPlan['subject'][number]),
    }
];
