/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";
import FormComponent, { PageConfig } from "../core/FormComponent";
import * as Yup from "yup";

import {  subjectService } from "../../../services/Academic/SubjectService";
import { Subject } from "../../../models/Academic/Subject";
import { toast } from "../../ui/toast/Toaster";

interface CreateUpdateSubjectFormProps {
    data?: Subject; // Data for update mode
    onSuccess?: () => void;
    onCancel?: () => void;
}

const CreateUpdateSubjectForm: React.FC<CreateUpdateSubjectFormProps> = ({ data, onSuccess, onCancel }) => {
    const isUpdate = !!data;

    // Flatten the user data if it exists so it matches form names
    const initialValues = React.useMemo(() => {
        return data ? { ...data } : {};
    }, [data]);

    const formPages: PageConfig[] = [
        {
            title: "Datos de la Asignatura",
            sections: [
                [
                    {
                        type: "text",
                        name: "code",
                        label: "Código",
                        placeholder: "Ej. FIS-101",
                        validation: Yup.string().required("El código es requerido")
                    },
                    {
                        type: "number",
                        name: "credits",
                        label: "Créditos",
                        placeholder: "Ej. 3",
                        validation: Yup.number().min(1, "Los créditos deben ser mayor a 0").required("Los créditos son requeridos")
                    }
                ],
                [
                    {
                        type: "text",
                        name: "name",
                        label: "Nombre",
                        placeholder: "Ej. Ingeniería de Sistemas",
                        validation: Yup.string().required("El nombre es requerido")
                    }
                ],
                [
                    {
                        type: "textarea",
                        name: "description",
                        label: "Descripción",
                        placeholder: "Descripción de la carrera",
                        validation: Yup.string().required("La descripción es requerida")
                    },
                ],
            ],
        }
    ];

    const handleSubmit = async (values: any) => {
        try {
            console.log("Valores procesados:", values);

            const { id, created_at, updated_at, ...dataSubject } = values;
            let response;

            if (isUpdate && data) {
                console.log("Actualizando asignatura");
                response = await subjectService.update(data.id, dataSubject)
            } else {
                console.log("Creando asignatura");
                response = await subjectService.create(dataSubject)
            }

            if (response) {
                toast.success(isUpdate ? "Asignatura actualizada correctamente" : "Asignatura creada correctamente");
                onSuccess?.();
            }
        } catch (error: any) {
            console.error("Error al procesar la asignatura:", error);
            const errorMessage = error.response?.data?.message || "Error al procesar la asignatura";
            toast.error(errorMessage);
        }
    };

    return (
        <FormComponent
            title={isUpdate ? "Actualizar Asignatura" : "Crear Nueva Asignatura"}
            pages={formPages}
            initialValues={initialValues}
            allowPageNavigation={isUpdate}
            onSubmit={handleSubmit}
            onCancel={onCancel}
            submitLabel={isUpdate ? "Actualizar Asignatura" : "Crear Asignatura"}
        />
    );
};

export default CreateUpdateSubjectForm;