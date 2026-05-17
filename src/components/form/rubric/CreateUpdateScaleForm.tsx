import React, { useMemo } from "react";
import FormComponent from "../core/FormComponent";
import { getFormScale } from "../../../constants/rubric/rubricConfig";

interface CreateUpdateScaleFormProps {
    data?: any;
    onSave?: (values: any) => Promise<void>;
    onCancel?: () => void;
}

/**
 * Formulario para crear/editar una escala individual,
 * consumiendo la configuración declarativa de rubricConfig.
 */
const CreateUpdateScaleForm: React.FC<CreateUpdateScaleFormProps> = ({ data, onSave, onCancel }) => {
    const isUpdate = !!data;
    const initialValues = useMemo(() => {
        return data ? { ...data } : { name: "", value: "", description: "" };
    }, [data]);

    const formPages = useMemo(() => getFormScale(), []);

    const handleSubmit = async (values: any) => {
        if (onSave) {
            await onSave(values);
        }
    };

    return (
        <FormComponent
            title={isUpdate ? "Actualizar Escala" : "Crear Nueva Escala"}
            pages={formPages}
            initialValues={initialValues}
            onSubmit={handleSubmit}
            onCancel={onCancel}
            submitLabel={isUpdate ? "Actualizar" : "Crear"}
        />
    );
};

export default CreateUpdateScaleForm;
