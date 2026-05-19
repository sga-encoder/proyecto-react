/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMemo } from "react";
import FormComponent from "../core/FormComponent";
import { CreateUpdateEnrollmentsFormProps } from "../../../models/Components/form/academic/CreateUpdateEnrollmentsForm";
import { getformUpdateCreateEnrollments, entityNameEnrollments } from "../../../constants/management/enrollmentsConfig";

const CreateUpdateEnrollmentsForm: React.FC<CreateUpdateEnrollmentsFormProps> = ({ data, onCancel, onSave }) => {
    const isUpdate = !!data;

    const initialValues = useMemo(() => {
        return data ? { ...data } : {};
    }, [data]);

    const formPages = useMemo(() => getformUpdateCreateEnrollments(), []);

    const handleSubmit = async (values: any) => {
        if (onSave) {
            const { id, created_at, updated_at, ...dataEnrollments } = values;
            await onSave(dataEnrollments);
        }
    };

    return (
        <FormComponent
            title={isUpdate ? `Actualizar ${entityNameEnrollments}` : `Crear Nuevo ${entityNameEnrollments}`}
            pages={formPages}
            initialValues={initialValues}
            allowPageNavigation={isUpdate}
            onSubmit={handleSubmit}
            onCancel={onCancel}
            submitLabel={isUpdate ? "Actualizar" : "Crear"}
        />
    );
};

export default CreateUpdateEnrollmentsForm;
