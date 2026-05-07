import React, { useState, useEffect, useMemo } from "react";
import * as Yup from "yup";
import { PageConfig } from "../../core/FormComponent";
import FormComponent from "../../core/FormComponent";
import { Subject } from "../../../../models/Academic/Subject";
import { StudyPlan } from "../../../../models/Academic/StudyPlan";

interface CreateUpdateStudyPlanFormProps {
    onFormSubmit?: (values: any) => void;
    onSuccess?: () => void;
    onCancel?: () => void;
    data?: StudyPlan['subject'][number];
    subjects: Subject[];
    selectedSubject?: Subject;
    planName?: string;
    year?: number;
    careerId?: string;
    isPublished?: boolean;
}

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

    const formPages: PageConfig[] = [
        {
            title: "Datos de la Asignatura en el Plan de Estudios",
            sections: [
                [
                    { type: "hidden", name: "name" },
                    { type: "hidden", name: "year" },
                    { type: "hidden", name: "career_id" },
                    { type: "hidden", name: "is_published" }
                ],
                [
                    {
                        type: "select",
                        name: "id",
                        label: "Asignatura",
                        placeholder: "Selecciona una asignatura",
                        options: subjectOptions,
                        validation: Yup.string().required("La asignatura es requerida"),
                        disabled: isPreloaded,
                        hidden: isPreloaded,
                        onChange: (e: any) => setSelectedSubjectId(e.target?.value || e || ""),
                    },
                ],
                [
                    {
                        type: "number",
                        name: "suggested_semester",
                        label: "Semestre Sugerido",
                        placeholder: "Ej. 3",
                        validation: Yup.number().min(1, "El semestre sugerido debe ser mayor a 0").required("El semestre sugerido es requerido")
                    },
                    {
                        type: "number",
                        name: "credits",
                        label: "Créditos",
                        placeholder: "Ej. 3",
                        disabled: true,
                        hidden: isPreloaded,
                        value: selectedSubjectData?.credits,
                        validation: Yup.number().min(1, "Los créditos deben ser mayor a 0").required("Los créditos son requeridos")
                    }
                ],
            ],
        }
    ];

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
