/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMemo } from "react";
import FormComponent from "../core/FormComponent";
import { CreateUpdateSemesterFormProps } from "../../../models/Components/form/academic/CreateUpdateSemesterForm";
import { getformUpdateCreateSemester } from "../../../constants/academic/semesterConfig";

const CreateUpdateSemesterForm: React.FC<CreateUpdateSemesterFormProps> = ({ data, onCancel, onSave }) => {
    const isUpdate = !!data;

    const initialValues = useMemo(() => {
        if (!data) {
            return {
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

    const formPages = useMemo(() => getformUpdateCreateSemester(isUpdate), [isUpdate]);

    const handleSubmit = async (values: any) => {
        if (onSave) {
            const { id, created_at, updated_at, ...semesterData } = values;
            await onSave(semesterData);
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