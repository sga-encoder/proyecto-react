/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMemo } from "react";
import FormComponent from "../core/FormComponent";
import { CreateUpdateRubricFormProps } from "../../../models/Components/form/rubric/CreateUpdateRubricForm";
import { getFormRubric, entityNameRubric } from "../../../constants/rubric/rubricConfig";

const CreateUpdateRubricForm: React.FC<CreateUpdateRubricFormProps> = ({ data, onCancel, onSave }) => {
    const isUpdate = !!data;

    const initialValues = useMemo(() => {
        return data ? { ...data } : {};
    }, [data]);

    const formPages = useMemo(() => getFormRubric(), []);

    const handleSubmit = async (values: any) => {
        if (onSave) {
            const { id, created_at, updated_at, ...dataRubric } = values;
            await onSave(dataRubric);
        }
    };

    return (
        <FormComponent
            title={isUpdate ? `Actualizar ${entityNameRubric}` : `Crear Nuevo ${entityNameRubric}` }
            pages={formPages}
            initialValues={initialValues}
            allowPageNavigation={isUpdate}
            onSubmit={handleSubmit}
            onCancel={onCancel}
            submitLabel={isUpdate ? "Actualizar" : "Crear"}
        />
    );
};

export default CreateUpdateRubricForm;
