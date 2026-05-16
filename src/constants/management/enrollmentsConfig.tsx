import * as Yup from "yup";
import { ColumnConfig } from "../../models/Components/tables/TableComponent";
import {  PlusIcon } from "../../icons";
import { ActionConfig } from "../../models/Components/common/ActionButton";
import { Icon } from "../../components/ui/Icon";
import { FilterFieldConfig } from "../../models/Components/form/composite/FilterSection";
import { PageConfig } from "../../models/Components/form/core/FormComponent";
import { Student } from "../../models/Pages/Management/Users/Student";
import UserAvatar from "../../components/common/UserAvatar";

export const entityNameEnrollments = "Enrollments";

export const getPagesActionsEnrollments = (
    handleCreate: () => void,
): ActionConfig[] => [
        {
            name: `Agregar ${entityNameEnrollments}`,
            icon: <Icon icon={PlusIcon} size={4} />,
            onAction: handleCreate,
            shortcut: "A",
            variant: "primary",
        },
    ];

export const getFilterFieldsEnrollments = (): FilterFieldConfig[] => [
    {
        type: "select",
        name: "status",
        dataKey: "is_active",
        label: "Estado",
        options: [
            { value: true, label: "Activo" },
            { value: false, label: "Inactivo" },
        ],
        placeholder: "Todos los estados",
        shortcutKey: "E",
    },
];

export const getColumnsAllStudentsForEnrollments = (): ColumnConfig[] => [
    { label: "Codigo", key: "code", type: "text" },
    {
        label: "Nombre",
        key: "name",
        type: "imgText",
        render: (row: Student) => ({
            imgSrc: <UserAvatar seed={row.email} />,
            text: `${row.profile?.first_name ?? ''} ${row.profile?.last_name ?? ''}`
        })
    },
    {
        label: "identificacion",
        key: "profile.identification",
        type: "text"
    },
    {
        label: "Correo Electronico",
        key: "email",
        type: "text"
    }
];

export const getColumnsStudentsWithCredits = (): ColumnConfig[] => [
    { label: "Codigo", key: "code", type: "text" },
    {
        label: "Nombre",
        key: "name",
        type: "imgText",
        render: (row: any) => ({
            imgSrc: <UserAvatar seed={row.email} />,
            text: `${row.profile?.first_name ?? ''} ${row.profile?.last_name ?? ''}`
        })
    },
    {
        label: "Creditos",
        key: "enrollment.total_credits",
        type: "text",
        render: (row: any) => row.enrollment?.total_credits ?? 0
    }
];

export const getColumnsAvailableGroupsForEnrollments = (): ColumnConfig[] => [
    { label: "Cod. Grupo", key: "group_code", type: "text" },
    { label: "Nombre", key: "name", type: "text" },
    { 
        label: "Plan de Estudio", 
        key: "study_plans", 
        type: "badgeList"
    },
    { 
        label: "Creditos", 
        key: "subject.credits", 
        type: "text",
        render: (row: any) => row.subject?.credits ?? 0
    }
];

export const getColumnsCurrentGroupsForEnrollments = (): ColumnConfig[] => [
    { label: "Cod. Grupo", key: "group_code", type: "text" },
    { label: "Nombre", key: "name", type: "text" },
    { 
        label: "Carrera", 
        key: "careers", 
        type: "badgeList"
    },
    { 
        label: "Plan de Estudio", 
        key: "study_plans", 
        type: "badgeList"
    },
    { 
        label: "Creditos", 
        key: "subject.credits", 
        type: "text",
        render: (row: any) => row.subject?.credits ?? 0
    }
];

export const getformUpdateCreateEnrollments = (): PageConfig[] => [
    {
        title: "Datos de la Inscripción",
        sections: [
            [
                {
                    type: "text",
                    name: "code",
                    label: "Código",
                    placeholder: "Ej. ING-SIS",
                    validation: Yup.string().required("El código es requerido")
                }
            ],
        ]
    }
]
