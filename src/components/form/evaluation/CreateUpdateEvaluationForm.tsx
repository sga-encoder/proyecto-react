/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMemo } from "react";
import FormComponent from "../core/FormComponent";
import { CreateUpdateEvaluationFormProps } from "../../../models/Components/form/evaluation/CreateUpdateEvaluationForm";
import { getFormEvaluation, entityNameEvaluation } from "../../../constants/evaluation/evaluationConfig";

const CreateUpdateEvaluationForm: React.FC<CreateUpdateEvaluationFormProps> = ({ data, onCancel, onSave, evaluations = [], rubrics = [], loading, isLockedFields }) => {
    const isUpdate = !!data;

    const initialValues = useMemo(() => {
        return data ? { ...data } : {};
    }, [data]);



    const remainingWeight = useMemo(() => {
        const otherEvaluations = data ? evaluations.filter((e) => e.id !== data.id) : evaluations;
        const sum = otherEvaluations.reduce((acc, e) => acc + (Number(e.weight) || 0), 0);
        const rem = 100 - sum;
        return rem < 0 ? 0 : rem;
    }, [evaluations, data]);

    const formPages = useMemo(() => 
        getFormEvaluation(rubrics, remainingWeight, isLockedFields, data?.weight), 
    [rubrics, remainingWeight, isLockedFields, data]);

    const handleSubmit = async (values: any) => {
        if (onSave) {
            const { id, created_at, updated_at, subject, rubric, group, ...dataEvaluation } = values;
            
            await onSave(dataEvaluation);
        }
    };

    if (loading) {
        return <div className="p-4 text-center text-gray-500">Cargando formulario...</div>;
    }

    return (
        <FormComponent
            title={isUpdate ? `Actualizar ${entityNameEvaluation}` : `Crear Nuevo ${entityNameEvaluation}` }
            pages={formPages}
            initialValues={initialValues}
            allowPageNavigation={isUpdate}
            onSubmit={handleSubmit}
            onCancel={onCancel}
            submitLabel={isUpdate ? "Actualizar" : "Crear"}
        />
    );
};

export default CreateUpdateEvaluationForm;

