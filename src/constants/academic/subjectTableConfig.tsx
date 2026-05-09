import { ActionConfig } from "../../models/Components/common/ActionButton";
import { ColumnConfig } from "../../models/Components/tables/TableComponent";
import { Subject } from "../../models/Pages/Academic/Subject";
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
): ActionConfig<Subject>[] => [
    {
        name: "Editar",
        shortcut: "e",
        icon: <PencilIcon />,
        onAction: (row) => handleUpdate(row),
    },
    {
        name: "Opciones",
        icon: <HorizontaLDots />,
        shortcut: "o",
        actions: [
            {
                name: (row) => row.is_active ? "Desactivar" : "Activar",
                shortcut: "d",
                icon: <BoltIcon />,
                onAction: (row) => handleDisable(row),
            },
            {
                name: "Ver",
                shortcut: "v",
                icon: <EyeIcon />,
                onAction: (row) => handleView(row),
            }
        ]
    },
];
