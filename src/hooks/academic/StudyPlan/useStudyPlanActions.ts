/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef } from "react";
import { Subject } from "../../../models/Pages/Academic/Subject";
import { studyPlanService } from "../../../services/Academic/StudyPlanServices";
import { careerService } from "../../../services/Academic/CareerService";
import { subjectService } from "../../../services/Academic/SubjectService";
import { toast } from "../../../components/ui/toast/Toaster";
import { StudyPlan, PublishedPlanWarningContext, UseStudyPlanActionsProps } from "../../../models/Pages/Academic/StudyPlan";
import { StudyPlanState, StudyPlanAction } from "../../../Reducer/Academic/studyPlanReducer";

export const useStudyPlanActions = ({ state, dispatch, selectors }: UseStudyPlanActionsProps<StudyPlanState, React.Dispatch<StudyPlanAction>>) => {
    const {
        selectedCareer,
        selectedYear,
        filterByName,
        selectedVersion,
        hasUnsavedChanges,
        workingPlanItems,
        studyPlans
    } = state;

    const { currentSelectedPlanData } = selectors;

    // Ref para guardar el contexto de la acción de advertencia de plan publicado
    const publishedPlanWarningContextRef = useRef<PublishedPlanWarningContext>({
        action: null,
        data: null
    });


    /**
     * Carga inicial
     */
    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                const careersData = await careerService.get();
                dispatch({ type: "SET_CAREERS", payload: careersData });

                const subjectsData = await subjectService.get();
                dispatch({ type: "SET_DATA", payload: subjectsData });

                if (selectedCareer) {
                    handleCareerChange(selectedCareer, true);
                }
            } catch (error) {
                toast.error("Error al cargar datos iniciales");
            }
        };
        fetchInitialData();
    }, []);

    const handleCareerChange = async (careerId: string, skipConfirm = false) => {
        if (!skipConfirm && hasUnsavedChanges) {
            if (!window.confirm("Tienes cambios sin guardar. ¿Continuar?")) return;
        }
        dispatch({ type: "SET_SELECTED_CAREER", payload: careerId });

        studyPlanService.clearLocalDraft();

        if (careerId) {
            const data = await studyPlanService.getByCareerId(careerId);
            dispatch({ type: "SET_STUDY_PLANS", payload: data });

            if (filterByName) {
                const years = studyPlanService.getYearsForName(data, filterByName);
                if (years.length > 0) {
                    // Si ya tenemos un año seleccionado en el estado (hidratado de LS), intentamos usarlo
                    const yearToUse = (selectedYear && years.includes(selectedYear)) ? selectedYear : Math.max(...years);

                    dispatch({ type: "SET_SELECTED_YEAR", payload: yearToUse });

                    const versionToSelect = (selectedVersion)
                        ? selectedVersion
                        : studyPlanService.resolveDefaultVersion(data, filterByName, yearToUse);
                    if (versionToSelect) {
                        await handleVersionChange(versionToSelect, data, filterByName, yearToUse);
                    }
                } else {
                    dispatch({ type: "SET_FILTER_BY_NAME", payload: "" });
                    dispatch({ type: "SET_SELECTED_YEAR", payload: null });
                    dispatch({ type: "SET_SELECTED_VERSION", payload: null });
                    dispatch({ type: "SET_WORKING_ITEMS", payload: [] });
                }
            } else {
                dispatch({ type: "SET_SELECTED_YEAR", payload: null });
                dispatch({ type: "SET_SELECTED_VERSION", payload: null });
                dispatch({ type: "SET_WORKING_ITEMS", payload: [] });
            }
        } else {
            dispatch({ type: "SET_STUDY_PLANS", payload: [] });
            dispatch({ type: "SET_FILTER_BY_NAME", payload: "" });
            dispatch({ type: "SET_SELECTED_YEAR", payload: null });
            dispatch({ type: "SET_SELECTED_VERSION", payload: null });
        }
    };

    const handleNameFilterChange = async (name: string, providedPlans?: any[]) => {
        if (hasUnsavedChanges) {
            if (!window.confirm("Tienes cambios sin guardar. ¿Continuar?")) return;
        }

        dispatch({ type: "SET_FILTER_BY_NAME", payload: name });
        studyPlanService.clearLocalDraft();

        const currentPlans = providedPlans || studyPlans;

        const highestYear = studyPlanService.getLatestYearForName(currentPlans, name);
        if (highestYear) {
            dispatch({ type: "SET_SELECTED_YEAR", payload: highestYear });

            const versionToSelect = studyPlanService.resolveDefaultVersion(currentPlans, name, highestYear);
            if (versionToSelect) {
                await handleVersionChange(versionToSelect, currentPlans, name, highestYear);
            }
        } else {
            dispatch({ type: "SET_SELECTED_YEAR", payload: null });
            dispatch({ type: "SET_SELECTED_VERSION", payload: null });
        }
    };

    const handleYearChange = async (year: string | number) => {
        if (hasUnsavedChanges) {
            if (!window.confirm("Tienes cambios sin guardar. ¿Continuar?")) return;
        }
        const yearNum = typeof year === 'string' ? parseInt(year) : year;
        dispatch({ type: "SET_SELECTED_YEAR", payload: yearNum });
        dispatch({ type: "SET_WORKING_ITEMS", payload: [] });

        const versionToSelect = studyPlanService.resolveDefaultVersion(studyPlans, filterByName, yearNum);
        if (versionToSelect) {
            await handleVersionChange(versionToSelect, studyPlans, filterByName, yearNum);
        } else {
            dispatch({ type: "SET_SELECTED_VERSION", payload: null });
        }
    };

    const handleVersionChange = async (version: string | { major: number, minor: number }, providedPlans?: any[], providedName?: string, providedYear?: number) => {
        if (hasUnsavedChanges) {
            if (!window.confirm("Tienes cambios sin guardar. ¿Continuar?")) return;
        }

        const versionObj = typeof version === 'string'
            ? studyPlanService.parseVersion(version)
            : version;

        dispatch({ type: "SET_SELECTED_VERSION", payload: versionObj });

        const currentPlans = providedPlans || studyPlans;
        const currentName = providedName || filterByName;
        const currentYear = providedYear || selectedYear;

        if (currentYear === null) {
            dispatch({ type: "SET_WORKING_ITEMS", payload: [] });
            return;
        }

        const plan = studyPlanService.getPlanByMetadata(currentPlans, currentName, currentYear, versionObj);

        if (plan) {
            const subjects = await studyPlanService.getPlanSubjects(plan.id);
            dispatch({ type: "SET_WORKING_ITEMS", payload: subjects || [] });
        } else {
            dispatch({ type: "SET_WORKING_ITEMS", payload: [] });
        }
    };

    /**
     * ACCIÓN: GUARDAR BORRADOR (Versionado)
     */
    const handleSaveDraft = async () => {
        if (!selectedVersion) return;
        try {
            const planToSave: StudyPlan = {
                id: currentSelectedPlanData?.id || "",
                career_id: selectedCareer,
                name: filterByName,
                year: selectedYear || new Date().getFullYear(),
                status: 'draft',
                version: selectedVersion,
                is_published: false,
                subject: workingPlanItems
            };
            const finalVersion = await studyPlanService.savePlan(planToSave);
            toast.success(`Borrador guardado`);


            dispatch({ type: "SET_HAS_UNSAVED_CHANGES", payload: false });
            studyPlanService.clearLocalDraft();

            const data = await studyPlanService.getByCareerId(selectedCareer);

            // Actualizamos la lista de planes y movemos la selección a la nueva versión
            dispatch({ type: "SET_STUDY_PLANS", payload: data });
            dispatch({ type: "SET_SELECTED_VERSION", payload: finalVersion });


        } catch (error) {
            console.error("Error al guardar borrador:", error);
            toast.error("Error al guardar borrador");
        }
    };

    /**
     * ACCIÓN: AGREGAR MATERIA
     */
    const handleCreateStudyPlan = (subject?: Subject) => {
        if (!subject) return;

        if (currentSelectedPlanData?.status === 'public') {
            publishedPlanWarningContextRef.current = {
                action: 'add',
                data: subject
            };
            dispatch({ type: "TOGGLE_PUBLISHED_PLAN_WARNING", payload: true });
            return;
        }

        // Añadir directamente al plan de trabajo
        dispatch({
            type: "ADD_WORKING_ITEM",
            payload: {
                id: subject.id,
                code: subject.code,
                name: subject.name,
                credits: subject.credits
            }
        });

        toast.success(`${subject.name} añadida al plan`);
    };



    /**
     * ACCIÓN: ELIMINAR ITEM
     */
    const handleRemoveItemFromPublishedPlan = (item: any) => {
        if (currentSelectedPlanData?.status === 'public') {
            publishedPlanWarningContextRef.current = {
                action: 'remove',
                data: item
            };
            dispatch({ type: "TOGGLE_PUBLISHED_PLAN_WARNING", payload: true });
        } else {
            dispatch({ type: "OPEN_DELETE_MODAL", payload: item });
        }
    };

    /**
     * ACCIÓN: CONFIRMAR ADVERTENCIA DE PLAN PUBLICADO
     */
    const handleConfirmPublishedPlanWarning = async () => {
        try {
            const { action, data } = publishedPlanWarningContextRef.current;
            if (!action) return;

            const newVersion = studyPlanService.getNextVersion(studyPlans, filterByName, 'minor');

            dispatch({ type: "SET_SELECTED_VERSION", payload: newVersion });
            dispatch({ type: "SET_HAS_UNSAVED_CHANGES", payload: true });
            dispatch({ type: "TOGGLE_PUBLISHED_PLAN_WARNING", payload: false });

            publishedPlanWarningContextRef.current = { action: null, data: null };

            if (action === 'add' && data) {
                dispatch({
                    type: "ADD_WORKING_ITEM",
                    payload: {
                        id: data.id,
                        code: data.code,
                        name: data.name,
                        credits: data.credits
                    }
                });
            } else if (action === 'remove' && data) {
                dispatch({ type: "OPEN_DELETE_MODAL", payload: data });
            }

            toast.success(`Plan convertido a versión borrador ${newVersion.major}.${newVersion.minor}`);
        } catch (error) {
            console.error("Error al convertir plan a borrador:", error);
            toast.error("Error al convertir plan a borrador");
        }
    };

    /**
     * ACCIÓN: RENOMBRAR PLAN
     */
    const handleRenamePlan = async (newName: string) => {
        try {
            await studyPlanService.updatePlanName(selectedCareer, filterByName, newName);
            toast.success("Planes de estudio actualizados correctamente");
            dispatch({ type: "TOGGLE_RENAMING_MODAL", payload: false });
            await handleCareerChange(selectedCareer, true);
        } catch (error) {
            console.error(error);
            toast.error("Error al actualizar los planes");
        }
    };

    /**
     * ACCIÓN: PUBLICAR/DESPUBLICAR PLAN
     */
    const handlePublishPlan = async (publishYear: string) => {
        if (!selectedVersion || selectedYear === null) return;
        try {
            const publishYearNum = parseInt(publishYear);
            const isPublished = currentSelectedPlanData?.is_published || false;
            const newPublishState = !isPublished;

            await studyPlanService.updateIsPublished(
                selectedCareer,
                filterByName,
                publishYearNum,
                newPublishState,
                selectedVersion,
                selectedYear
            );

            toast.success(`Plan ${newPublishState ? 'publicado' : 'despublicado'} correctamente`);
            dispatch({ type: "TOGGLE_PUBLISH_MODAL", payload: false });
            await handleCareerChange(selectedCareer, true);
        } catch (error) {
            console.error(error);
            toast.error("Error al procesar la publicación");
        }
    };

    /**
     * ACCIÓN: CREAR NUEVO PLAN (Inicialización)
     */
    const handleCreateNewPlan = (name: string, year: string | number) => {
        const yearNum = typeof year === 'string' ? parseInt(year) : year;
        dispatch({ type: "SET_FILTER_BY_NAME", payload: name });
        dispatch({ type: "SET_SELECTED_YEAR", payload: yearNum });
        dispatch({ type: "SET_SELECTED_VERSION", payload: { major: 0, minor: 0 } });
        dispatch({ type: "SET_WORKING_ITEMS", payload: [] });
        dispatch({ type: "SET_HAS_UNSAVED_CHANGES", payload: false });
        dispatch({ type: "TOGGLE_CREATE_PLAN_MODAL", payload: false });
        studyPlanService.clearLocalDraft();
    };

    return {
        handleCareerChange,
        handleNameFilterChange,
        handleYearChange,
        handleVersionChange,
        handleCreateStudyPlan,
        handleSaveDraft,
        handleConfirmPublishedPlanWarning,
        handleRemoveItemFromPublishedPlan,
        handleRenamePlan,
        handlePublishPlan,
        handleCreateNewPlan
    };
};
