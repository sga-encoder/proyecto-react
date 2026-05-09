import { ActionConfig } from "../../models/Components/common/ActionButton";
import { ColumnConfig } from "../../models/Components/tables/TableComponent";
import { Student } from "../../models/Pages/Users/Student";
import { Teacher } from "../../models/Pages/Users/Teacher";
import UserAvatar from "../../components/common/UserAvatar";
import { PencilIcon, HorizontaLDots, BoltIcon, EyeIcon } from "../../icons";

export const getColumnsUser = (): ColumnConfig[] => [
    { label: "Código", key: "code", type: "text" },
    {
        label: "Usuario",
        key: "user",
        type: "imgText",
        render: (row: Student | Teacher) => ({
            imgSrc: <UserAvatar seed={row.email} />,
            text: `${row.profile.first_name} ${row.profile.last_name}`
        })
    },
    { label: "Email", key: "email", type: "text" },
    {
        label: "Rol",
        key: "role",
        type: "status",
        render: (row: Student | Teacher) => ({
            status: row.role,
            textLogic: (s: string) => s === "STUDENT" ? "Estudiante" : s === "TEACHER" ? "Profesor" : s,
            statusLogic: (s: string) => s === "STUDENT" ? "success" : s === "TEACHER" ? "warning" : "error",
        })
    },
    { label: "Fecha de Creación", key: "created_at", type: "date" },
    {
        label: "Estado", key: "is_active", type: "status",
        render: (row: Student | Teacher) => ({
            status: row.is_active,
            textLogic: (s: boolean) => s ? "Activo" : "Inactivo",
            statusLogic: (s: boolean) => s ? "success" : "error",
        })
    },
];

export const getActionsUser = (
    handleUpdate: (row: Student | Teacher) => void,
    handleDisable: (row: Student | Teacher) => void,
    handleView: (row: Student | Teacher) => void
): ActionConfig<Student | Teacher>[] => [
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
