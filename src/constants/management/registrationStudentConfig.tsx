import * as Yup from "yup";
import { ColumnConfig } from "../../models/Components/tables/TableComponent";
import { RegistrationStudent } from "../../models/Pages/Management/RegistrationStudent";
import { PencilIcon, HorizontaLDots, BoltIcon, EyeIcon, PlusIcon, AlertIcon } from "../../icons";
import { ActionConfig } from "../../models/Components/common/ActionButton";
import { Icon } from "../../components/ui/Icon";
import { FilterFieldConfig } from "../../models/Components/form/composite/FilterSection";
import { PageConfig } from "../../models/Components/form/core/FormComponent";
import { Career } from "../../models/Pages/Academic/Career";
import { Student } from "../../models/Pages/Management/Users/Student";
import UserAvatar from "../../components/common/UserAvatar";
import StatusIcon from "../../components/ui/StatusIcon";
import InfoList from "../../components/ui/InfoList";

export const entityNameRegistrationStudent = "Matricular Estudiante";

export const getPagesActionsRegistrationStudent = (
    handleCreate: () => void,
): ActionConfig[] => [
        {
            name: `Agregar ${entityNameRegistrationStudent}`,
            icon: <Icon icon={PlusIcon} size={4} />,
            onAction: handleCreate,
            shortcut: "A",
            variant: "primary",
        },
    ];

export const getFilterFieldsRegistrationStudent = (): FilterFieldConfig[] => [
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

export const getColumnsRegistrationStudent = (careers: Career[], students: Student[]): ColumnConfig[] => [
    {
        label: "Estudiante",
        key: "student_id",
        type: "imgText",
        render: (row: RegistrationStudent) => {
            const student = students.find(s => s.profile.id === row.student_id);
            return {
                imgSrc: <UserAvatar seed={student?.email ?? ''} />,
                text: `${student?.profile.first_name ?? ''} ${student?.profile.last_name ?? ''}`
            }
        }
    },
    {
        label: "Carrera",
        key: "career_id",
        type: "text",
        render: (row: RegistrationStudent) => {
            const career = careers.find(c => c.id === row.career_id);
            return career ? career.name : row.career_id;
        }
    },
    {
        label: "Estado Academico", key: "academic_status", type: "status",
        render: (row: RegistrationStudent) => {
            let text: string;
            let status: "success" | "error" | "brand" | "info" | "warning" | "gray";
            switch (row.academic_status) {
                case "ACTIVE":
                    text = "Activo";
                    status = "success";
                    break;
                case "INACTIVE":
                    text = "Inactivo";
                    status = "error";
                    break;
                case 'GRADUATED':
                    text = "Graduado";
                    status = "brand";
                    break;
                default:
                    text = "No Registrado";
                    status = "info";
                    break;
            }
            return {
                status: row.academic_status,
                textLogic: () => text,
                statusLogic: () => status,
            }
        }
    },
    {
        label: "Estado", key: "is_active", type: "status",
        render: (row: RegistrationStudent) => ({
            status: row.is_active,
            textLogic: (s: boolean) => s ? "Activo" : "Inactivo",
            statusLogic: (s: boolean) => s ? "success" : "error",
        })
    },
];

export const getActionsRegistrationStudent = (
    handleUpdate: (row: RegistrationStudent) => void,
    handleDisable: (row: RegistrationStudent) => void,
    handleView: (row: RegistrationStudent) => void
): ActionConfig<RegistrationStudent>[] => [
        {
            shortcut: "e",
            icon: <Icon icon={PencilIcon} size={4} />,
            variant: "primary",
            onAction: (row) => handleUpdate(row),
        },
        {
            icon: <Icon icon={HorizontaLDots} size={4} />,
            shortcut: "o",
            variant: "primary",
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
                }
            ]
        },
    ];

export const getCrudModalIconRegistrationStudent = (item: RegistrationStudent) => (
    <StatusIcon isActive={item?.is_active} icon={<Icon icon={AlertIcon} />} />
);

export const getRenderItemInfoRegistrationStudent = (item: RegistrationStudent, students: Student[]) => {
    const student = students.find(s => s.profile.id === item?.student_id);
    const name = student ? `${student.profile.first_name} ${student.profile.last_name}` : "N/A";
    return (
        <InfoList items={[{ label: "Estudiante", value: name }]} />
    );
};

const getColumnsUserFormRegistrationStudent = (): ColumnConfig[] => [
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
]

const getColumnsCareerFormRegistrationStudent = (): ColumnConfig[] => [
    { label: "Codigo", key: "code", type: "text" },
    {
        label: "Nombre",
        key: "name",
        type: "text",
    },
    {
        label: "",
        key: "is_active",
        type: "status",
        render: (row: Career) => ({
            status: row.is_active,
            textLogic: (s: boolean) => s ? "Activo" : "Inactivo",
            statusLogic: (s: boolean) => s ? "success" : "error",
        })
    }
]


export const getFormRegistrationStudent = (students: Student[], careers: Career[]): PageConfig[] => [
    {
        title: `Datos del Estudiante`,
        sections: [
            [
                {
                    type: "table",
                    subType: "radio",
                    name: "student_id",
                    rowKey: "profile.id",
                    data: students,
                    columns: getColumnsUserFormRegistrationStudent(),
                    pagination: true,
                    validation: Yup.string().required("El estudiante es requerido"),
                    maxRows: 5,
                    filterConfig: {
                        searchPlaceholder: "Buscar estudiante por nombre, código o identificación...",
                        searchFields: [(u: any) => `${u.profile?.first_name ?? ""} ${u.profile?.last_name ?? ""}`, "code", "email", (u: any) => u.profile?.identification ?? ""],
                    },
                }
            ],
        ],
    },
    {
        title: `datos de la Carrera`,
        sections: [
            [
                {
                    type: "table",
                    subType: "radio",
                    name: "career_id",
                    data: careers,
                    columns: getColumnsCareerFormRegistrationStudent(),
                    pagination: true,
                    validation: Yup.string().required("La carrera es requerida"),
                    maxRows: 5,
                    filterConfig: {
                        searchPlaceholder: "Buscar carrera por nombre o código...",
                        searchFields: ["name", "code"],
                    },
                }
            ]
        ]
    }, {
        title: "datos de la matricula",
        sections: [
            [
                {
                    type: "text",
                    name: "admission_period",
                    label: "Periodo de Ingreso",
                    validation: Yup.string()
                        .required("El periodo de ingreso es requerido")
                        .matches(/^\d{4}-[1-2]$/, "El formato debe ser AAAA-P (ej: 2026-1 o 2026-2)"),
                },
            ], [
                {
                    type: "select",
                    name: "academic_status",
                    label: "Estado Academico Inicial",
                    options: [
                        { value: "ACTIVE", label: "Activo" },
                        { value: "INACTIVE", label: "Inactivo" },
                        { value: "GRADUATED", label: "Graduado" }
                    ],
                    validation: Yup.string().required("El estado academico inicial es requerido"),
                }
            ],
            [
                {
                    type: "hidden",
                    name: "is_active",
                    value: true,
                }
            ]
        ]
    }
];
