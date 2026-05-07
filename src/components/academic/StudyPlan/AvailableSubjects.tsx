import React from "react";
import FilterSection from "../../../components/form/composite/FilterSection";
import TableComponent from "../../../components/tables/TableComponent";
import { PlusIcon } from "../../../icons";
import { Subject } from "../../../models/Academic/Subject";
import { getColumnsSubject, getActionsSubject } from "../../../constants/academic/StudyPlan";

interface AvailableSubjectsProps {
    subjectsAvailableToAdd: Subject[];
    filteredData: Subject[];
    filters: any;
    isPlanSelected: boolean;
    subjectsInCurrentPlanIds: Set<string>;
    handleFilteredData: (data: any[]) => void;
    handleSearch: (query: string) => void;
    handleFilterChange: (name: string, value: string) => void;
    handleClear: () => void;
    handleCreateStudyPlan: (subject: Subject) => void;
}

export const AvailableSubjects: React.FC<AvailableSubjectsProps> = ({
    subjectsAvailableToAdd,
    filteredData,
    filters,
    isPlanSelected,
    subjectsInCurrentPlanIds,
    handleFilteredData,
    handleSearch,
    handleFilterChange,
    handleClear,
    handleCreateStudyPlan
}) => {
    const searchFields = ["name", "code"];
    const searchShortcutKey = "F";
    const clearShortcutKey = "L";

    return (
        <div className="lg:w-[30%] lg:sticky lg:top-6">
            <div className="mb-6 flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-500/10 border border-brand-100 dark:border-brand-500/20 shadow-sm">
                    <PlusIcon className="w-5 h-5 text-brand-600 dark:text-brand-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white/90">
                    {isPlanSelected ? "Agregar al Plan" : "Asignaturas Disponibles"}
                </h3>
            </div>
            <FilterSection
                data={subjectsAvailableToAdd}
                onFilteredData={handleFilteredData}
                searchFields={searchFields}
                searchPlaceholder="Buscar..."
                onSearch={handleSearch}
                searchShortcutKey={searchShortcutKey}
                filterValues={filters}
                onFilterChange={handleFilterChange}
                onClear={handleClear}
                clearShortcutKey={clearShortcutKey}
            />
            <div className="mt-4">
                <TableComponent
                    columns={getColumnsSubject()}
                    data={filteredData.length > 0 ? filteredData.filter(s => !subjectsInCurrentPlanIds.has(s.id)) : subjectsAvailableToAdd}
                    actions={getActionsSubject(handleCreateStudyPlan)}
                />
            </div>
        </div>
    );
};
