import { ActionConfig, ColumnConfig } from "../../components/tables/TableComponent";
import { Subject } from "../../models/Academic/Subject";
import { PencilIcon, HorizontaLDots, BoltIcon, EyeIcon } from "../../icons";

export const getColumnsSubject = (): ColumnConfig[] => [
    { label: "Código", key: "code", type: "text" },
    { label: "Nombre", key: "name", type: "text" },
    { label: "Descripción", key: "description", type: "text" },
    { label: "Créditos", key: "credits", type: "text" },
    {
        label: "Estado", key: "is_active", type: "status",
        render: (row: Subject) => ({
            status: row.is_active,
            textLogic: (s: boolean) => s ? "Activo" : "Inactivo",
            statusLogic: (s: boolean) => s ? "success" : "error",
        })
    },
    { label: "Fecha de Actualización", key: "updated_at", type: "date" },
];

export const getActionsSubject = (
    handleUpdate: (row: Subject) => void,
    handleDisable: (row: Subject) => void,
    handleView: (row: Subject) => void
): ActionConfig[] => [
    {
        shortcut: "e",
        icon: <PencilIcon />,
        onAction: (row) => handleUpdate(row as Subject),
    },
    {
        icon: <HorizontaLDots />,
        shortcut: "o",
        actions: [
            {
                name: (row) => (row as Subject).is_active ? "Desactivar" : "Activar",
                shortcut: "d",
                icon: <BoltIcon />,
                onAction: (row) => handleDisable(row as Subject),
            },
            {
                name: "Ver",
                shortcut: "v",
                icon: <EyeIcon />,
                onAction: (row) => handleView(row as Subject),
            }
        ]
    },
];
