/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import FormComponent from "../core/FormComponent";
import * as Yup from "yup";
import { PageConfig } from "../../../models/Components/form/core/FormComponent";

import { userService } from "../../../services/Users/userService";
import { RegisterStudent } from "../../../models/Pages/Users/Student";
import { RegisterTeacher } from "../../../models/Pages/Users/Teacher";
import { toast } from "../../ui/toast/Toaster";
import { CreateUpdateUserFormProps } from "../../../models/Components/form/management/CreateUpdateUserForm";


const CreateUpdateUserForm: React.FC<CreateUpdateUserFormProps> = ({ data, onSuccess, onCancel }) => {
  const isUpdate = !!data;

  // Flatten the user data if it exists so it matches form names
  const initialValues = React.useMemo(() => {
    if (!data) return null;
    return {
      ...data,
      firstName: data.profile?.first_name || "",
      lastName: data.profile?.last_name || "",
      identification: data.profile?.identification || "",
      phone: data.phone || "",
      role: data.role || "STUDENT",
    };
  }, [data]);

  const formPages: PageConfig[] = [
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

  const handleSubmit = async (values: any) => {
    try {
      console.log("Valores procesados:", values);

      const dataUser: RegisterStudent | RegisterTeacher = values
      let response;

      if (isUpdate) {
        console.log("Actualizando usuario");
        response = await userService.update(data.id, dataUser)
      } else {
        console.log("Creando usuario");
        response = await userService.create(dataUser)
      }

      if (response) {
        toast.success(isUpdate ? "Usuario actualizado correctamente" : "Usuario creado correctamente");
        onSuccess?.();
      }
    } catch (error: any) {
      console.error("Error al procesar el usuario:", error);
      const errorMessage = error.response?.data?.message || "Error al procesar el usuario";
      toast.error(errorMessage);
    }
  };

  return (
    <FormComponent
      title={isUpdate ? "Actualizar Usuario" : "Crear Nuevo Usuario"}
      pages={formPages}
      initialValues={initialValues}
      allowPageNavigation={isUpdate}
      onSubmit={handleSubmit}
      onCancel={onCancel}
      submitLabel={isUpdate ? "Actualizar Usuario" : "Crear Usuario"}
      backLabel="Anterior"
      nextLabel="Siguiente"
    />
  );
};

export default CreateUpdateUserForm;
