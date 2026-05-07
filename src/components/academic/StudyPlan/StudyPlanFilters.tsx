import React from "react";
import FilterSection from "../../form/composite/FilterSection";

interface StudyPlanFiltersProps {
    careers: any[];
    uniquePlanNames: string[];
    dynamicYears: number[];
    dynamicVersions: string[];
    selectedCareer: string;
    selectedYear: number | null;
    filterByName: string;
    selectedVersion: { major: number; minor: number } | null;
    hasUnsavedChanges: boolean;
    isCurrentPlanPublished: boolean;
    onFilterChange: (name: string, value: string) => void;
    onSaveDraft: () => void;
    onRename: () => void;
    onCreatePlan: () => void;
    onPublish: () => void;
}

export const StudyPlanFilters: React.FC<StudyPlanFiltersProps> = ({
    careers,
    uniquePlanNames,
    dynamicYears,
    dynamicVersions,
    selectedCareer,
    selectedYear,
    filterByName,
    selectedVersion,
    hasUnsavedChanges,
    isCurrentPlanPublished,
    onFilterChange,
    onSaveDraft,
    onRename,
    onCreatePlan,
    onPublish
}) => {
    
    // Configuración del Smart Button
    const getMainActionConfig = () => {
        // 1. Si hay cambios sin guardar, la prioridad es Guardar el Borrador
        if (hasUnsavedChanges) {
            return {
                name: "Guardar Borrador",
                variant: "primary" as const,
                onAction: onSaveDraft,
                disabled: !filterByName || !selectedCareer || !selectedYear
            };
        }

        // 2. Si el plan ya está publicado, la opción es Despublicar
        if (isCurrentPlanPublished) {
            return {
                name: "Despublicar",
                variant: "warning" as const,
                onAction: onPublish,
                disabled: !filterByName || !selectedCareer || !selectedYear || !selectedVersion
            };
        }

        // 3. Por defecto (guardado y no publicado), la opción es Publicar
        return {
            name: "Publicar",
            variant: "warning" as const,
            onAction: onPublish,
            disabled: !filterByName || !selectedCareer || !selectedYear || !selectedVersion
        };
    };

    const mainAction = getMainActionConfig();

    return (
        <FilterSection
            filterFields={[
                {
                    type: "select",
                    label: "Carrera",
                    name: "career_id",
                    options: careers.map((c) => ({ value: c.id, label: c.name })),
                    placeholder: "Selecciona una carrera",
                },
                {
                    type: "select",
                    label: "Nombre del Plan",
                    name: "name_filter",
                    options: uniquePlanNames.map((name) => ({ value: name, label: name })),
                    placeholder: "Selecciona un plan",
                    disabled: !selectedCareer,
                },
                {
                    type: "select",
                    label: "Año",
                    name: "year",
                    options: dynamicYears.map((year) => ({ value: year.toString(), label: `Año ${year}` })),
                    placeholder: "Selecciona un año",
                    disabled: !filterByName,
                },
                {
                    type: "select",
                    label: "Versión",
                    name: "version",
                    options: dynamicVersions.map((v) => ({ value: v.split(' ')[0], label: v })),
                    placeholder: "Versión",
                    disabled: !selectedYear,
                }
            ]}
            filterValues={{
                career_id: selectedCareer,
                year: selectedYear?.toString() || "",
                name_filter: filterByName,
                version: selectedVersion ? `${selectedVersion.major}.${selectedVersion.minor}` : ""
            }}
            onFilterChange={onFilterChange}
            actions={[
                {
                    name: "Cambiar Nombre",
                    variant: "outline",
                    disabled: !filterByName || !selectedCareer || hasUnsavedChanges,
                    onAction: onRename,
                },
                {
                    name: "Crear Nuevo Plan",
                    variant: "outline",
                    disabled: !selectedCareer,
                    onAction: onCreatePlan,
                },
                {
                    ...mainAction
                }
            ]}
        />
    );
};
