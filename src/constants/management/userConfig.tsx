import * as Yup from "yup";
import { ActionConfig } from "../../models/Components/common/ActionButton";
import { ColumnConfig } from "../../models/Components/tables/TableComponent";
import { Student } from "../../models/Pages/Users/Student";
import { Teacher } from "../../models/Pages/Users/Teacher";
import UserAvatar from "../../components/common/UserAvatar";
import { PencilIcon, HorizontaLDots, BoltIcon, EyeIcon, PlusIcon } from "../../icons";
import { FilterFieldConfig } from "../../models/Components/form/composite/FilterSection";
import { PageConfig } from "../../models/Components/form/core/FormComponent";

export const entityNameUser = "Usuario";


export const getPagesActionsUser = (
    handleCreate: () => void,
): ActionConfig[] => [
        {
          name: `Agregar ${entityNameUser}`,
          icon: <PlusIcon />,
          onAction: handleCreate,
          shortcut: "A",
          variant: "primary",
        },
      ]
    

export const getFilterFieldsUser = (): FilterFieldConfig[] => [
    {
        type: "select",
        name: "role",
        label: "Rol",
        options: [
            { value: "STUDENT", label: "Estudiante" },
            { value: "TEACHER", label: "Profesor" },
        ],
        placeholder: "Todos los roles",
        shortcutKey: "R",
    },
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
        shortcut: "e",
        icon: <PencilIcon />,
        onAction: (row) => handleUpdate(row),
    },
    {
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

export const getformUpdateCreateUser = (isUpdate: boolean): PageConfig[] => [
    {
      title: "Datos de Usuario",
      sections: [
        [
          {
            type: "email",
            name: "email",
            label: "Correo Electrónico",
            placeholder: "juan@example.com",
            validation: Yup.string().email("Email inválido").required("El email es requerido")
          },
          {
            type: "password",
            name: "password",
            label: "Contraseña",
            placeholder: "********",
            hidden: isUpdate,
            validation: isUpdate 
              ? Yup.string().optional() 
              : Yup.string().min(6, "Mínimo 6 caracteres").required("La contraseña es requerida")
          },
        ],
        [
          {
            type: "text",
            name: "code",
            label: "Código",
            placeholder: "Ej. STD-123",
            validation: Yup.string().required("El código es requerido")
          },
          // {
          //   type: "select",
          //   name: "is_active",
          //   label: "Estado",
          //   hidden: !isUpdate,
          //   options: [
          //     { label: "Activo", value: "true" },
          //     { label: "Inactivo", value: "false" }
          //   ],
          //   validation: isUpdate ? Yup.string().required("El estado es requerido") : Yup.string().optional()
          // }
        ],
      ],
    },
    {
      title: "Rol y Detalles",
      sections: [
        [
          {
            type: "switcher",
            name: "role",
            label: "Tipo de Perfil",
            value: "STUDENT",
            options: [
              {
                label: "👨‍🎓 Estudiante",
                value: "STUDENT",
                sections: [
                  [
                    {
                      type: "text",
                      name: "first_name",
                      label: "Nombre(s)",
                      placeholder: "Ej. Juan",
                      validation: Yup.string().required("El nombre es requerido")
                    },
                    {
                      type: "text",
                      name: "last_name",
                      label: "Apellido(s)",
                      placeholder: "Ej. Perez",
                      validation: Yup.string().required("El apellido es requerido")
                    }
                  ],
                  [
                    {
                      type: "text",
                      name: "phone",
                      label: "Teléfono",
                      placeholder: "Ej. 311-222-3333",
                      validation: Yup.string()
                        .matches(/^[0-9]+$/, "Solo se permiten números")
                        .length(10, "El teléfono debe tener 10 dígitos")
                        .required("El teléfono es requerido")
                    },
                    {
                      type: "text",
                      name: "identification",
                      label: "Identificación",
                      placeholder: "Ej. 123456789",
                      validation: Yup.string().required("La identificación es requerida")
                    }
                  ]
                ]
              },
              {
                label: "👨‍🏫 Profesor",
                value: "TEACHER",
                sections: [
                  [
                    {
                      type: "text",
                      name: "first_name",
                      label: "Nombre(s)",
                      placeholder: "Ej. Juan",
                      validation: Yup.string().required("El nombre es requerido")
                    },
                    {
                      type: "text",
                      name: "last_name",
                      label: "Apellido(s)",
                      placeholder: "Ej. Perez",
                      validation: Yup.string().required("El apellido es requerido")
                    }
                  ],
                  [
                    {
                      type: "text",
                      name: "identification",
                      label: "Identificación",
                      placeholder: "Ej. 123456789",
                      validation: Yup.string().required("La identificación es requerida")
                    },
                    {
                      type: "text",
                      name: "phone",
                      label: "Teléfono",
                      placeholder: "Ej. 311-222-3333",
                      validation: Yup.string()
                        .matches(/^[0-9]+$/, "Solo se permiten números")
                        .length(10, "El teléfono debe tener 10 dígitos")
                        .required("El teléfono es requerido")
                    }
                  ],
                  [
                    {
                      type: "select",
                      name: "specialty",
                      label: "Especialidad",
                      options: [
                        { label: "Sistemas", value: "sistemas" },
                        { label: "Administración", value: "administracion" },
                        { label: "Ciencias Básicas", value: "ciencias" }
                      ]
                    }
                  ]
                ]
              }
            ],
          }
        ]
      ]
    }
  ];
    

