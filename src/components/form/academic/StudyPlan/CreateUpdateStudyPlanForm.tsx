import React, { useState, useEffect, useMemo } from "react";
import FormComponent from "../../core/FormComponent";
import { CreateUpdateStudyPlanFormProps } from "../../../../models/Components/form/academic/StudyPlan/CreateUpdateStudyPlanForm";
import { getformUpdateCreateStudyPlanItem } from "../../../../constants/academic/studyPlanConfig";

const CreateUpdateStudyPlanForm: React.FC<CreateUpdateStudyPlanFormProps> = ({
    onFormSubmit,
    onSuccess,
    onCancel,
    data,
    subjects,
    selectedSubject,
    planName,
    year,
    careerId,
    isPublished
}) => {
    const isPreloaded = !!selectedSubject;
    const [selectedSubjectId, setSelectedSubjectId] = useState<string>(selectedSubject?.id || data?.id || "");

    useEffect(() => {
        if (selectedSubject) {
            setSelectedSubjectId(selectedSubject.id);
        }
    }, [selectedSubject]);

    const selectedSubjectData = useMemo(() => {
        return subjects.find(s => s.id === selectedSubjectId);
    }, [subjects, selectedSubjectId]);

    const subjectOptions = useMemo(() => {
        return subjects.map(s => ({
            value: s.id,
            label: `${s.code} - ${s.name}`
        }));
    }, [subjects]);

    const initialValues = {
        name: planName || "",
        year: year || new Date().getFullYear(),
        career_id: careerId || "",
        id: selectedSubjectId,
        suggested_semester: data?.suggested_semester || undefined,
        credits: selectedSubjectData?.credits || 0,
        is_published: isPublished || false,
    };

    const formPages = useMemo(() => 
        getformUpdateCreateStudyPlanItem(subjectOptions, isPreloaded, selectedSubjectData?.credits),
    [subjectOptions, isPreloaded, selectedSubjectData?.credits]);

    const handleSubmit = async (values: any) => {
        try {
            const { credits, ...rest } = values;
            const finalData = {
                id: isPreloaded ? selectedSubject?.id : rest.id,
                suggested_semester: Number(rest.suggested_semester)
            };

            onFormSubmit?.(finalData);
            onSuccess?.();
            
        } catch (error) {
            console.error("Error en submit:", error);
        }
    };

    return (
        <FormComponent
            title={isPreloaded ? "Configurar Materia" : (data ? "Editar Materia" : "Agregar Materia")}
            pages={formPages}
            initialValues={initialValues}
            onSubmit={handleSubmit}
            onCancel={onCancel}
        />
    );
};

export default CreateUpdateStudyPlanForm;
