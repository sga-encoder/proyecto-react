/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMemo } from "react";
import FormComponent from "../core/FormComponent";
import { CreateUpdateSubjectFormProps } from "../../../models/Components/form/academic/CreateUpdateSubjectForm";
import { getformUpdateCreateSubject } from "../../../constants/academic/subjectConfig";

const CreateUpdateSubjectForm: React.FC<CreateUpdateSubjectFormProps> = ({ data, onCancel, onSave }) => {
    const isUpdate = !!data;

    const initialValues = useMemo(() => {
        return data ? { ...data } : {};
    }, [data]);

    const formPages = useMemo(() => getformUpdateCreateSubject(), []);

    const handleSubmit = async (values: any) => {
        if (onSave) {
            const { id, created_at, updated_at, ...dataSubject } = values;
            await onSave(dataSubject);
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