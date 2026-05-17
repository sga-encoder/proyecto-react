/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useMemo, useState, useEffect } from "react";
import FormComponent from "../core/FormComponent";
import { CreateUpdateCriterionFormProps } from "../../../models/Components/form/rubric/CreateUpdateCriterionForm";
import { getFormCriterion } from "../../../constants/rubric/rubricConfig";
import { scaleService } from "../../../services/Rubric/ScaleService";
import { Scale } from "../../../models/Pages/Rubric/Scale";

const entityName = "Criterio";

const CreateUpdateCriterionForm: React.FC<CreateUpdateCriterionFormProps> = ({
    data,
    onCancel,
    onSave,
    rubricId,
    criteria = [],
}) => {
    const isUpdate = !!data;
    const [initialScales, setInitialScales] = useState<Scale[]>([]);

    useEffect(() => {
        if (isUpdate && data?.id) {
            scaleService.getScalesByCriterionId(data.id).then((scales) => {
                setInitialScales(scales);
            });
        }
    }, [isUpdate, data]);

    const initialValues = useMemo(() => {
        return data
            ? { ...data, scales: initialScales, scale_type: "custom" }
            : { name: "", description: "", weight: "", rubric_id: rubricId ?? "", scales: [], scale_type: "default" };
    }, [data, rubricId, initialScales]);

    const formPages = useMemo(
        () => getFormCriterion(rubricId, criteria, data),
        [rubricId, criteria, data]
    );

    const handleSubmit = async (values: any) => {
        if (onSave) {
            // scale_type es solo un campo de UI para seleccionar el modo de escalas;
            // no debe enviarse al backend ya que Criterion(**payload) lo rechazaría con 500.
            const { id, created_at, updated_at, scale_type, ...rest } = values;
            await onSave({ ...rest, weight: Number(rest.weight) });
        }
    };

    return (
        <FormComponent
            title={isUpdate ? `Actualizar ${entityName}` : `Crear Nuevo ${entityName}`}
            pages={formPages}
            initialValues={initialValues}
            allowPageNavigation={isUpdate}
            onSubmit={handleSubmit}
            onCancel={onCancel}
            submitLabel={isUpdate ? "Actualizar" : "Crear"}
        />
    );
};

export default CreateUpdateCriterionForm;
