/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React
// ,{ useEffect } 
from "react";
import FormComponent, { PageConfig } from "../core/FormComponent";
import * as Yup from "yup";

// import { careerService } from "../../../services/Academic/CareerService";
import { semesterService } from "../../../services/Academic/SemesterService";
import { Semester } from "../../../models/Academic/Semester";
import { toast } from "../../ui/toast/Toaster";

interface CreateUpdateSemesterFormProps {
    data?: Semester; // Data for update mode
    onSuccess?: () => void;
    onCancel?: () => void;
}

const CreateUpdateSemesterForm: React.FC<CreateUpdateSemesterFormProps> = ({ data, onSuccess, onCancel }) => {
    const isUpdate = !!data;

    /* 
    // Lógica de carreras comentada para futura implementación por carrera
    const [careerOptions, setCareerOptions] = React.useState<{ label: string, value: string }[]>([]);

    useEffect(() => {
        const loadCareers = async () => {
            try {
                const careers = await careerService.get();
                setCareerOptions(careers.map(c => ({
                    label: c.name,
                    value: c.id
                })));
            } catch (error) {
                console.error("Error cargando carreras:", error);
            }
        };
        loadCareers();
    }, []);
    */

    // Flatten the semester data if it exists so it matches form names
    const initialValues = React.useMemo(() => {
        if (!data) {
            return {
                // career_id: "",
                name: "",
                code: "",
                start_date: "",
                end_date: "",
                is_active: true
            };
        }
        return {
            ...data,
            start_date: data.start_date ? new Date(data.start_date).toISOString().split('T')[0] : "",
            end_date: data.end_date ? new Date(data.end_date).toISOString().split('T')[0] : "",
            is_active: data.is_active ?? true
        };
    }, [data]);

    const formPages: PageConfig[] = [
        {
            title: "Información General",
            sections: [
                /* 
                [
                    {
                        type: "select",
                        name: "career_id",
                        label: "Carrera",
                        options: careerOptions,
                        placeholder: "Selecciona una carrera",
                        hidden: isUpdate,
                        validation: Yup.string().required("La carrera es requerida")
                    },
                ],
                */
                [
                    {
                        type: "text",
                        name: "name",
                        label: "Nombre del Semestre",
                        placeholder: "Ej: 2024-1",
                        validation: Yup.string().required("El nombre es requerido")
                    },
                    {
                        type: "text",
                        name: "code",
                        label: "Código",
                        placeholder: "Ej: SEM20241",
                        validation: Yup.string().required("El código es requerido")
                    },
                ],
                [
                    {
                        type: "date",
                        name: "start_date",
                        label: "Fecha Inicio",
                        placeholder: "Fecha inicio",
                        validation: Yup.date().required("La fecha de inicio es requerida")
                    },
                    {
                        type: "date",
                        name: "end_date",
                        label: "Fecha Fin",
                        placeholder: "Fecha fin",
                        validation: Yup.date().required("La fecha de fin es requerida")
                    },
                ],
                [
                    {
                        type: "select",
                        name: "is_active",
                        label: "Estado",
                        hidden: isUpdate,
                        options: [
                            { label: "Activo", value: true },
                            { label: "Inactivo", value: false }
                        ],
                        validation: isUpdate ? Yup.mixed().required("El estado es requerido") : Yup.mixed().optional()
                    }
                ],
            ],
        }
    ];

    const handleSubmit = async (values: any) => {
        try {
            console.log("Valores procesados:", values);

            const { id, created_at, updated_at, ...semesterData } = values;

            let response;

            if (isUpdate && data) {
                console.log("Actualizando semestre");
                response = await semesterService.update(data.id, semesterData)
            } else {
                console.log("Creando semestre");
                response = await semesterService.create(semesterData)
            }

            if (response) {
                toast.success(isUpdate ? "Semestre actualizado correctamente" : "Semestre creado correctamente");
                onSuccess?.();
            }
        } catch (error: any) {
            console.error("Error al procesar el semestre:", error);
            const errorMessage = error.response?.data?.message || "Error al procesar el semestre";
            toast.error(errorMessage);
        }
    };

    return (
        <FormComponent
            title={isUpdate ? "Actualizar Semestre" : "Crear Nuevo Semestre"}
            pages={formPages}
            initialValues={initialValues}
            allowPageNavigation={isUpdate}
            onSubmit={handleSubmit}
            onCancel={onCancel}
            submitLabel={isUpdate ? "Actualizar Semestre" : "Crear Semestre"}
        />
    );
};

export default CreateUpdateSemesterForm;