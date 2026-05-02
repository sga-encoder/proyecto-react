/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";
import FormComponent, { PageConfig } from "../core/FormComponent";
import * as Yup from "yup";

import { careerService } from "../../../services/Academic/CareerService";
import { Career } from "../../../models/Academic/Career";
import { toast } from "../../ui/toast/Toaster";

interface CreateUpdateCareerFormProps {
    data?: Career; // Data for update mode
    onSuccess?: () => void;
    onCancel?: () => void;
}

const CreateUpdateCareerForm: React.FC<CreateUpdateCareerFormProps> = ({ data, onSuccess, onCancel }) => {
    const isUpdate = !!data;

    // Flatten the user data if it exists so it matches form names
    const initialValues = React.useMemo(() => {
        return data ? { ...data } : {};
    }, [data]);

    const formPages: PageConfig[] = [
        {
            title: "Datos de la Carrera",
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

            const { id, created_at, updated_at, ...dataCareer } = values;
            let response;

            if (isUpdate && data) {
                console.log("Actualizando carrera");
                response = await careerService.update(data.id, dataCareer)
            } else {
                console.log("Creando carrera");
                response = await careerService.create(dataCareer)
            }

            if (response) {
                toast.success(isUpdate ? "Carrera actualizada correctamente" : "Carrera creada correctamente");
                onSuccess?.();
            }
        } catch (error: any) {
            console.error("Error al procesar la carrera:", error);
            const errorMessage = error.response?.data?.message || "Error al procesar la carrera";
            toast.error(errorMessage);
        }
    };

    return (
        <FormComponent
            title={isUpdate ? "Actualizar Carrera" : "Crear Nueva Carrera"}
            pages={formPages}
            initialValues={initialValues}
            allowPageNavigation={isUpdate}
            onSubmit={handleSubmit}
            onCancel={onCancel}
            submitLabel={isUpdate ? "Actualizar Carrera" : "Crear Carrera"}
        />
    );
};

export default CreateUpdateCareerForm;