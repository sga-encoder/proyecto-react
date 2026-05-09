/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMemo } from "react";
import FormComponent from "../core/FormComponent";
import { CreateUpdateCareerFormProps } from "../../../models/Components/form/academic/CreateUpdateCareerForm";
import { getformUpdateCreateCareer } from "../../../constants/academic/careerConfig";

const CreateUpdateCareerForm: React.FC<CreateUpdateCareerFormProps> = ({ data, onCancel, onSave }) => {
    const isUpdate = !!data;

    const initialValues = useMemo(() => {
        return data ? { ...data } : {};
    }, [data]);

    const formPages = useMemo(() => getformUpdateCreateCareer(), []);

    const handleSubmit = async (values: any) => {
        if (onSave) {
            const { id, created_at, updated_at, ...dataCareer } = values;
            await onSave(dataCareer);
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