import React from "react";
import FilterSection from "../../../components/form/composite/FilterSection";
import TableComponent from "../../../components/tables/TableComponent";
import { PlusIcon, DocsIcon } from "../../../icons";
import { Subject } from "../../../models/Academic/Subject";
import { StudyPlan } from "../../../models/Academic/StudyPlan";
import { getColumnsStudyPlan, getActionsStudyPlan } from "../../../constants/academic/StudyPlan";

interface CurrentPlanContentProps {
    filterByName: string;
    selectedYear: number | null;
    selectedVersion: { major: number; minor: number } | null;
    workingPlanItems: StudyPlan['subject'];
    subjects: Subject[];
    onSearch: (searchTerm: string) => void;
    onClear: () => void;
    handleCreateStudyPlan: () => void;
    handleEditStudyPlan: (item: StudyPlan['subject'][number]) => void;
    handleRemoveItem: (item: StudyPlan['subject'][number]) => void;
}

export const CurrentPlanContent: React.FC<CurrentPlanContentProps> = ({
    filterByName,
    selectedYear,
    selectedVersion,
    workingPlanItems,
    subjects,
    onSearch,
    onClear,
    handleCreateStudyPlan,
    handleEditStudyPlan,
    handleRemoveItem
}) => {
    const vStr = selectedVersion ? `${selectedVersion.major}.${selectedVersion.minor}` : "N/A";

    return (
        <div className="flex-1 lg:w-[70%] pt-8 lg:pt-0 lg:pl-8 border-t lg:border-t-0 lg:border-l border-gray-200 dark:border-gray-800">
            <div className="mb-6 flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-500/10 border border-brand-100 dark:border-brand-500/20 shadow-sm">
                    <DocsIcon className="w-5 h-5 text-brand-600 dark:text-brand-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white/90">
                    Contenido del Plan: <span className="text-brand-600 dark:text-brand-400">{filterByName} ({selectedYear ?? 'N/A'}) - v{vStr}</span>
                </h3>
            </div>

            <FilterSection
                onSearch={onSearch}
                searchFields={["name", "code"]}
                searchPlaceholder="Filtrar contenido..."
                searchShortcutKey="F"
                onClear={onClear}
                clearShortcutKey="L"
                actions={[{
                    name: 'Agregar manual',
                    icon: <PlusIcon className="w-4 h-4" />,
                    onAction: handleCreateStudyPlan,
                    shortcut: "A",
                    variant: "primary",
                }]}
            />
            <div className="mt-4">
                <TableComponent
                    columns={getColumnsStudyPlan(subjects)}
                    data={workingPlanItems}
                    actions={getActionsStudyPlan(
                        handleEditStudyPlan,
                        handleRemoveItem
                    )}
                />
            </div>
        </div>
    );
};
