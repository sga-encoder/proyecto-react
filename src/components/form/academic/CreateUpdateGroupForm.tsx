/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMemo } from "react";
import FormComponent from "../core/FormComponent";
import { CreateUpdateGroupFormProps } from "../../../models/Components/form/academic/CreateUpdateGroupForm";
import { getFormGroup, entityNameGroup } from "../../../constants/academic/groupConfig";

const CreateUpdateGroupForm: React.FC<CreateUpdateGroupFormProps> = ({ data, onCancel, onSave, subjects, semesters }) => {
    const isUpdate = !!data;

    const initialValues = useMemo(() => {
        return data ? { ...data } : {};
    }, [data]);

    const subjectOptions = useMemo(() => {
            return subjects.map((s: any) => ({
                value: s.id,
                label: `${s.code} - ${s.name}`
            }));
        }, [subjects]);

    const semesterOptions = useMemo(() => {
        return semesters.map((s: any) => ({
            value: s.id,
            label: `${s.code} - ${s.name}`
        }));
    }, [semesters]);

    const formPages = useMemo(() => getFormGroup(subjectOptions, semesterOptions), [subjectOptions, semesterOptions]);

    const handleSubmit = async (values: any) => {
        if (onSave) {
            const { id, created_at, updated_at, ...dataGroup } = values;
            await onSave(dataGroup);
        }
    };

    return (
        <FormComponent
            title={isUpdate ? `Actualizar ${entityNameGroup}` : `Crear Nuevo ${entityNameGroup}` }
            pages={formPages}
            initialValues={initialValues}
            allowPageNavigation={isUpdate}
            onSubmit={handleSubmit}
            onCancel={onCancel}
            submitLabel={isUpdate ? "Actualizar" : "Crear"}
        />
    );
};

export default CreateUpdateGroupForm;
