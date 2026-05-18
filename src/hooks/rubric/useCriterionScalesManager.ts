import { useEffect, useCallback, useReducer } from "react";
import { useFormikContext } from "formik";
import { scaleService } from "../../services/Rubric/ScaleService";
import { Scale } from "../../models/Pages/Rubric/Scale";
import { CriterionScalesManagerProps, UseCriterionScalesManagerReturn } from "../../models/Pages/Rubric/CriterionScalesManager";
import { criterionScalesManagerReducer, initialCriterionScalesManagerState } from "../../Reducer/Rubric/criterionScalesManagerReducer";

/**
 * Centraliza todo el estado y la lógica del CriterionScalesManager.
 * - Carga plantillas desde scaleService al montar
 * - Gestiona la selección de plantilla y la carga de escalas asociadas
 * - Maneja la creación de nuevas plantillas (con modal en vez de prompt/alert)
 * - Expone handlers CRUD para escalas locales (sobre valores de Formik)
 */
export function useCriterionScalesManager(
    type: CriterionScalesManagerProps["type"]
): UseCriterionScalesManagerReturn {
    const { values, setFieldValue } = useFormikContext<any>();
    const scalesList: Scale[] = values.scales || [];

    const [state, dispatch] = useReducer(criterionScalesManagerReducer, initialCriterionScalesManagerState);

    // 1. Cargar plantillas al montar
    useEffect(() => {
        dispatch({ type: "SET_LOADING", payload: true });
        scaleService
            .getTemplates()
            .then((loadedTemplates) => {
                dispatch({ type: "SET_TEMPLATES", payload: loadedTemplates });
                if (loadedTemplates.length > 0) {
                    const defaultTemplate = loadedTemplates[0];
                    dispatch({ type: "SET_SELECTED_TEMPLATE", payload: defaultTemplate.id });

                    // Solo cargamos las escalas por defecto si la lista de escalas actual está vacía.
                    // Esto evita sobrescribir las escalas al editar un criterio o al cambiar de paso en el wizard.
                    if (type === "default" && (!values.scales || values.scales.length === 0)) {
                        scaleService
                            .getScalesByCriterionId(defaultTemplate.id)
                            .then((scales) => {
                                setFieldValue(
                                    "scales",
                                    scales.map(({ name, description, value }) => ({
                                        name,
                                        description,
                                        value,
                                    }))
                                );
                            });
                    }
                }
            })
            .finally(() => dispatch({ type: "SET_LOADING", payload: false }));
    }, [type, setFieldValue]);

    // 2. Cambio de plantilla seleccionada
    const handleTemplateChange = useCallback(
        async (templateId: string) => {
            dispatch({ type: "SET_SELECTED_TEMPLATE", payload: templateId });
            dispatch({ type: "SET_LOADING", payload: true });
            try {
                const scales = await scaleService.getScalesByCriterionId(templateId);
                setFieldValue(
                    "scales",
                    scales.map(({ name, description, value }) => ({ name, description, value }))
                );
            } catch (e) {
                console.error("Error al cargar escalas de la plantilla:", e);
            } finally {
                dispatch({ type: "SET_LOADING", payload: false });
            }
        },
        [setFieldValue]
    );

    // 3a. Abre el modal de nombrado
    const handleSaveAsTemplate = useCallback(() => {
        if (scalesList.length === 0) return;
        dispatch({ type: "OPEN_NAMING_MODAL" });
    }, [scalesList.length]);

    // 3b. Confirmar la creación de la plantilla (llamado desde el modal de nombrado)
    const handleConfirmSaveAsTemplate = useCallback(
        async (templateName: string) => {
            dispatch({ type: "CLOSE_NAMING_MODAL" });
            dispatch({ type: "SET_SAVING_TEMPLATE", payload: true });
            dispatch({ type: "SET_FEEDBACK", payload: "" });
            try {
                const newTemplate = await scaleService.createTemplate(templateName.trim(), scalesList);
                if (newTemplate) {
                    dispatch({ type: "ADD_TEMPLATE", payload: newTemplate });
                    dispatch({ type: "SET_FEEDBACK", payload: "¡Plantilla de escala guardada correctamente!" });
                    setTimeout(() => dispatch({ type: "SET_FEEDBACK", payload: "" }), 3000);
                }
            } catch (e) {
                console.error("Error al guardar plantilla:", e);
            } finally {
                dispatch({ type: "SET_SAVING_TEMPLATE", payload: false });
            }
        },
        [scalesList]
    );

    const handleCancelNamingModal = useCallback(() => dispatch({ type: "CLOSE_NAMING_MODAL" }), []);

    // 4. Abrir modal de escala en modo "agregar"
    const handleAddScale = useCallback(() => {
        dispatch({ type: "OPEN_SCALE_MODAL" });
    }, []);

    // 5. Abrir modal de escala en modo "editar"
    const handleEditScale = useCallback((row: Scale) => {
        dispatch({ type: "OPEN_SCALE_MODAL", payload: row });
    }, []);

    // 6. Eliminar una escala de la lista local de Formik
    const handleDeleteScale = useCallback(
        (row: Scale) => {
            setFieldValue(
                "scales",
                scalesList.filter((s) => s !== row)
            );
        },
        [scalesList, setFieldValue]
    );

    // 7. Guardar una escala individual (create / update en la lista local de Formik)
    const handleSaveScale = useCallback(
        async (scaleData: any) => {
            const formatted = { ...scaleData, value: Number(scaleData.value) };
            if (state.editingScale) {
                setFieldValue(
                    "scales",
                    scalesList.map((s) => (s === state.editingScale ? { ...s, ...formatted } : s))
                );
            } else {
                setFieldValue("scales", [...scalesList, formatted]);
            }
            dispatch({ type: "CLOSE_SCALE_MODAL" });
        },
        [state.editingScale, scalesList, setFieldValue]
    );

    const handleCloseScaleModal = useCallback(() => {
        dispatch({ type: "CLOSE_SCALE_MODAL" });
    }, []);

    return {
        scalesList,
        ...state,
        handleTemplateChange,
        handleSaveAsTemplate,
        handleConfirmSaveAsTemplate,
        handleCancelNamingModal,
        handleAddScale,
        handleEditScale,
        handleDeleteScale,
        handleSaveScale,
        handleCloseScaleModal,
    };
}
