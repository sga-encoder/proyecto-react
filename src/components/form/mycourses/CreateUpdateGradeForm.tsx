/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMemo } from "react";
import FormComponent from "../core/FormComponent";
import { CreateUpdateGradeFormProps } from "../../../models/Components/form/mycourses/CreateUpdateGradeForm";
import { getFormGrade, entityNameGrade } from "../../../constants/mycourses/gradeConfig";

const CreateUpdateGradeForm: React.FC<CreateUpdateGradeFormProps> = ({ data, onCancel, onSave }) => {
    const isUpdate = !!data;

    const initialValues = useMemo(() => {
        return data ? { ...data } : {};
    }, [data]);

    const formPages = useMemo(() => getFormGrade(), []);

    const handleSubmit = async (values: any) => {
        if (onSave) {
            const { id, created_at, updated_at, ...dataGrade } = values;
            await onSave(dataGrade);
        }
    };

    return (
        <FormComponent
            title={isUpdate ? `Actualizar ${entityNameGrade}` : `Crear Nuevo ${entityNameGrade}` }
            pages={formPages}
            initialValues={initialValues}
            allowPageNavigation={isUpdate}
            onSubmit={handleSubmit}
            onCancel={onCancel}
            submitLabel={isUpdate ? "Actualizar" : "Crear"}
        />
    );
};

export default CreateUpdateGradeForm;
