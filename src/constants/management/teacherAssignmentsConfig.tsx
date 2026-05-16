import { ColumnConfig } from "../../models/Components/tables/TableComponent";
import { ActionConfig } from "../../models/Components/common/ActionButton";
import { Icon } from "../../components/ui/Icon";
import { PlusIcon, TrashBinIcon } from "../../icons";
import { Teacher } from "../../models/Pages/Management/Users/Teacher";
import UserAvatar from "../../components/common/UserAvatar";

export const entityNameTeacherAssignments = "Asignación Docente";

export const getColumnsTeachersForAssignment = (): ColumnConfig[] => [
    { label: "Código", key: "code", type: "text" },
    {
        label: "Nombre",
        key: "name",
        type: "imgText",
        render: (row: Teacher) => ({
            imgSrc: <UserAvatar seed={row.email} />,
            text: `${row.profile?.first_name ?? ''} ${row.profile?.last_name ?? ''}`
        })
    },
    {
        label: "Identificación",
        key: "profile.identification",
        type: "text"
    },
    {
        label: "Especialidad",
        key: "profile.specialty",
        type: "text"
    }
];

export const getColumnsTeacherGroups = (): ColumnConfig[] => [
    { label: "Cod. Grupo", key: "group_code", type: "text" },
    { label: "Nombre", key: "name", type: "text" },
    { 
        label: "Asignatura", 
        key: "subject.name", 
        type: "text",
        render: (row: any) => row.subject?.name ?? "Sin asignatura"
    },
    {
        label: "Capacidad",
        key: "capacity",
        type: "text"
    }
];

export const getAvailableGroupActions = (
    onAdd: (row: any) => void,
    disabled: boolean
): ActionConfig[] => [
    {
        icon: <Icon icon={PlusIcon} size={4} />,
        onAction: onAdd,
        variant: "primary",
        disabled: disabled
    }
];

export const getAssignedGroupActions = (
    onRemove: (row: any) => void
): ActionConfig[] => [
    {
        icon: <Icon icon={TrashBinIcon} size={4} />,
        onAction: onRemove,
        variant: "danger",
    }
];
