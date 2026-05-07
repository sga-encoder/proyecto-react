import { ActionConfig, ColumnConfig } from "../../components/tables/TableComponent";
import { Semester } from "../../models/Academic/Semester";
import { PencilIcon, HorizontaLDots, BoltIcon, EyeIcon, TrashBinIcon } from "../../icons";

export const getColumnsSemester = (): ColumnConfig[] => [
    { label: "Código", key: "code", type: "text" },
    { label: "Nombre", key: "name", type: "text" },
    { label: "Fecha Inicio", key: "start_date", type: "date" },
    { label: "Fecha Final", key: "end_date", type: "date" },
    {
        label: "Estado", key: "is_active", type: "status",
        render: (row: Semester) => ({
            status: row.is_active,
            textLogic: (s: boolean) => s ? "Activo" : "Inactivo",
            statusLogic: (s: boolean) => s ? "success" : "error",
        })
    },
];

export const getActionsSemester = (
    handleUpdate: (row: Semester) => void,
    handleDisable: (row: Semester) => void,
    handleView: (row: Semester) => void,
    handleDelete: (row: Semester) => void
): ActionConfig[] => [
    {
        shortcut: "e",
        icon: <PencilIcon />,
        onAction: (row) => handleUpdate(row as Semester),
    },
    {
        icon: <HorizontaLDots />,
        shortcut: "o",
        actions: [
            {
                name: (row) => (row as Semester).is_active ? "Desactivar" : "Activar",
                shortcut: "d",
                icon: <BoltIcon />,
                onAction: (row) => handleDisable(row as Semester),
            },
            {
                name: "Ver",
                shortcut: "v",
                icon: <EyeIcon />,
                onAction: (row) => handleView(row as Semester),
            },
            {
                name: "Eliminar",
                shortcut: "x",
                icon: <TrashBinIcon />,
                onAction: (row) => handleDelete(row as Semester),
            }
        ]
    },
];
