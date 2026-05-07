import { useReducer, useEffect, useMemo } from "react";
import { studyPlanReducer, initialStudyPlanState, StudyPlanFilterState } from "../../../Reducer/Academic/studyPlanReducer";
import { useLocalStorage } from "../../../hooks/useLocalStorage";
import { studyPlanService } from "../../../services/Academic/StudyPlanServices";

export const useStudyPlanState = () => {
    const [state, dispatch] = useReducer(studyPlanReducer, initialStudyPlanState);

    // Persistencia en LocalStorage
    const [, setSavedCareer] = useLocalStorage<string>("study_plan_career", state.selectedCareer);
    const [, setSavedYear] = useLocalStorage<number | null>("study_plan_year", state.selectedYear);
    const [, setSavedNameFilter] = useLocalStorage<string>("study_plan_name_filter", state.filterByName);
    const [, setSavedVersion] = useLocalStorage<{ major: number; minor: number } | null>("study_plan_version", state.selectedVersion);
    const [, setSavedWorkingItems] = useLocalStorage<any[]>("study_plan_working_items", state.workingPlanItems);
    const [, setSavedHasChanges] = useLocalStorage<boolean>("study_plan_has_changes", state.hasUnsavedChanges);

    const {
        data: subjects,
        studyPlans,
        selectedCareer,
        selectedYear,
        filterByName,
        selectedVersion,
        workingPlanItems,
        hasUnsavedChanges,
    } = state;

    // Obtener nombres únicos de planes de estudio
    const uniquePlanNames = useMemo(() => {
        const names = studyPlanService.getUniqueNames(studyPlans);
        if (filterByName && !names.includes(filterByName)) {
            names.push(filterByName);
        }
        return names.sort();
    }, [studyPlans, filterByName]);

    // Calcular años disponibles para el nombre seleccionado
    const dynamicYears = useMemo(() => {
        const years = studyPlanService.getYearsForName(studyPlans, filterByName);
        const yNum = selectedYear !== null ? Number(selectedYear) : null;
        
        if (yNum !== null && !years.map(Number).includes(yNum)) {
            years.push(yNum);
        }
        return Array.from(new Set(years.map(Number))).sort((a, b) => b - a);
    }, [studyPlans, filterByName, selectedYear]);

    // Calcular versiones disponibles
    const dynamicVersions = useMemo(() => {
        if (selectedYear === null) return [];
        
        // Obtenemos versiones de la DB
        const versionsFromDb = studyPlanService.getVersionsForPlan(studyPlans, filterByName, Number(selectedYear));
        const vStr = selectedVersion ? `${selectedVersion.major}.${selectedVersion.minor}` : "";
        
        // Si no hay nada en la DB para este nombre/año y tenemos algo seleccionado, es un Borrador Local puro
        if (versionsFromDb.length === 0 && vStr) {
            return [`${vStr} (Borrador Local)`];
        }

        // Si hay versiones en la DB, revisamos si la nuestra ya está ahí
        const existsInDb = versionsFromDb.some(v => v.split(' ')[0] === vStr);
        const finalVersions = [...versionsFromDb];

        if (vStr && !existsInDb) {
            finalVersions.push(`${vStr} (Borrador Local)`);
        }
        
        return finalVersions.sort((a, b) => {
            const vA = a.split(' ')[0].split('.').map(Number);
            const vB = b.split(' ')[0].split('.').map(Number);
            if (vA[0] !== vB[0]) return vB[0] - vA[0];
            return vB[1] - vA[1];
        });
    }, [studyPlans, filterByName, selectedYear, selectedVersion]);

    // Verificar si la versión seleccionada está publicada
    const isCurrentPlanPublished = useMemo(() => {
        if (!selectedVersion || selectedYear === null) return false;
        const plan = studyPlanService.getPlanByMetadata(studyPlans, filterByName, selectedYear, selectedVersion);
        return plan?.status === 'public';
    }, [studyPlans, selectedYear, filterByName, selectedVersion]);

    // Datos del plan seleccionado actualmente
    const currentSelectedPlanData = useMemo(() => {
        if (!selectedVersion || selectedYear === null) return undefined;
        return studyPlanService.getPlanByMetadata(studyPlans, filterByName, selectedYear, selectedVersion);
    }, [studyPlans, filterByName, selectedYear, selectedVersion]);

    const isPlanSelected = !!selectedCareer && !!selectedYear && !!filterByName && !!selectedVersion;

    // Asignaturas que ya están en el plan actual
    const subjectsInCurrentPlanIds = useMemo(() => {
        if (!isPlanSelected || !workingPlanItems || !Array.isArray(workingPlanItems)) {
            return new Set<string>();
        }
        return new Set(workingPlanItems.map(p => p.id));
    }, [workingPlanItems, isPlanSelected]);

    // Asignaturas que aún no están en el plan
    const subjectsAvailableToAdd = useMemo(() => {
        return subjects.filter(s => !subjectsInCurrentPlanIds.has(s.id));
    }, [subjects, subjectsInCurrentPlanIds]);

    // Sincronizar cambios del reducer con LocalStorage
    useEffect(() => {
        setSavedCareer(selectedCareer);
        setSavedYear(selectedYear);
        setSavedNameFilter(filterByName);
        setSavedVersion(selectedVersion);
        setSavedWorkingItems(workingPlanItems);
        setSavedHasChanges(hasUnsavedChanges);
    }, [selectedCareer, selectedYear, filterByName, selectedVersion, workingPlanItems, hasUnsavedChanges, setSavedCareer, setSavedYear, setSavedNameFilter, setSavedVersion, setSavedWorkingItems, setSavedHasChanges]);

    const handleFilteredData = (data: any[]) => dispatch({ type: "SET_FILTERED_DATA", payload: data });
    const handleSearch = (query: string) => dispatch({ type: "SET_FILTER", field: "search", value: query });
    const handleFilterChange = (name: keyof StudyPlanFilterState, value: string) => dispatch({ type: "SET_FILTER", field: name, value: value });
    const handleClear = () => dispatch({ type: "SET_FILTER", field: "search", value: "" });

    return {
        state,
        dispatch,
        selectors: {
            uniquePlanNames,
            dynamicYears,
            dynamicVersions,
            isCurrentPlanPublished,
            isPlanSelected,
            subjectsInCurrentPlanIds,
            subjectsAvailableToAdd,
            currentSelectedPlanData,
            filteredStudyPlans: state.filteredStudyPlans
        },
        filters: {
            handleFilteredData,
            handleSearch,
            handleFilterChange,
            handleClear,
            filteredData: state.filteredData,
            filters: state.filters
        }
    };
};
