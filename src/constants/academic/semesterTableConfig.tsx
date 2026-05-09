import { ColumnConfig } from "../../models/Components/tables/TableComponent";
import { Semester } from "../../models/Pages/Academic/Semester";
import { PencilIcon, HorizontaLDots, BoltIcon, EyeIcon, TrashBinIcon } from "../../icons";
import { ActionConfig } from "../../models/Components/common/ActionButton";
import { Icon } from "../../components/ui/Icon";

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
): ActionConfig<Semester>[] => [
    {
        name: "Editar",
        shortcut: "e",
        icon: <Icon icon={PencilIcon} size={4} />,
        onAction: (row) => handleUpdate(row),
    },
    {
        name: "Opciones",
        icon: <Icon icon={HorizontaLDots} size={4} />,
        shortcut: "o",
        actions: [
            {
                name: (row) => row.is_active ? "Desactivar" : "Activar",
                shortcut: "d",
                icon: <Icon icon={BoltIcon} size={4} />,
                onAction: (row) => handleDisable(row),
            },
            {
                name: "Ver",
                shortcut: "v",
                icon: <Icon icon={EyeIcon} size={4} />,
                onAction: (row) => handleView(row),
            },
            {
                name: "Eliminar",
                shortcut: "x",
                icon: <Icon icon={TrashBinIcon} size={4} />,
                onAction: (row) => handleDelete(row),
            }
        ]
    },
];
