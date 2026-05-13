/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMemo } from "react";
import FormComponent from "../core/FormComponent";
import { CreateUpdateRegistrationStudentFormProps } from "../../../models/Components/form/management/CreateUpdateRegistrationStudentForm";
import { getFormRegistrationStudent, entityNameRegistrationStudent } from "../../../constants/management/registrationStudentConfig";

const CreateUpdateRegistrationStudentForm: React.FC<CreateUpdateRegistrationStudentFormProps> = ({ data, onCancel, onSave, students, careers }) => {
    const isUpdate = !!data;

    const initialValues = useMemo(() => {
        return data ? { ...data } : {};
    }, [data]);
    const formPages = useMemo(() => getFormRegistrationStudent(students, careers), [students, careers]);

    const handleSubmit = async (values: any) => {
        console.log(values)
        if (onSave) {
            const { id, created_at, updated_at, ...dataRegistrationStudent } = values;
            await onSave(dataRegistrationStudent);
        }
    };

    return (
        <FormComponent
            title={isUpdate ? `Actualizar ${entityNameRegistrationStudent}` : `Crear Nuevo ${entityNameRegistrationStudent}` }
            pages={formPages}
            initialValues={initialValues}
            allowPageNavigation={isUpdate}
            onSubmit={handleSubmit}
            onCancel={onCancel}
            submitLabel={isUpdate ? "Actualizar" : "Crear"}
        />
    );
};

export default CreateUpdateRegistrationStudentForm;
