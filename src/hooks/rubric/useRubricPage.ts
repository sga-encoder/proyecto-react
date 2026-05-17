import { useState, useEffect, useCallback, useMemo, useReducer } from "react";
import { rubricService } from "../../services/Rubric/RubricService";
import { criterionService } from "../../services/Rubric/CriterionService";
import { rubricReducer, initialRubricState } from "../../Reducer/Rubric/rubricReducer";
import { criterionReducer, initialCriterionState } from "../../Reducer/Rubric/criterionReducer";
import { useCrud } from "../useCrud";
import { Rubric } from "../../models/Pages/Rubric/Rubric";

const entityNameRubric = "Rúbrica";
const entityNameCriterion = "Criterio";

/**
 * Encapsula todo el estado y la lógica de la página de gestión de rúbricas:
 * - CRUD de rúbricas (via useCrud)
 * - Archivar / publicar rúbricas
 * - Selección de rúbrica activa
 * - CRUD de criterios de la rúbrica seleccionada (via useCrud)
 * - Cálculo de estadísticas de peso
 */
export function useRubricPage() {
    // ── Rúbricas ─────────────────────────────────────────────────────────────
    const [rubricState, rubricDispatch] = useReducer(rubricReducer, initialRubricState);
    const { createModal: rubricCreateModal, data: rubrics } = rubricState;

    const {
        fetchData: fetchRubrics,
        handleCreate: handleCreateRubric,
        handleUpdate: handleUpdateRubric,
        confirmStatusChange,
        handleSave: handleSaveRubric,
    } = useCrud({
        service: rubricService,
        dispatch: rubricDispatch,
        state: rubricState,
        entityName: entityNameRubric,
        onLoad: true,
    });

    const handleArchive = useCallback(
        async (row: Rubric) => {
            try {
                await rubricService.update(row.id, { ...row, is_archived: !row.is_archived });
                fetchRubrics();
            } catch (e) {
                console.error("Error al archivar/desarchivar rúbrica", e);
            }
        },
        [fetchRubrics]
    );

    const handlePublish = useCallback(
        async (row: Rubric) => {
            try {
                await rubricService.update(row.id, { ...row, is_public: !row.is_public });
                fetchRubrics();
            } catch (e) {
                console.error("Error al publicar/despublicar rúbrica", e);
            }
        },
        [fetchRubrics]
    );

    // ── Selección de rúbrica ──────────────────────────────────────────────────
    const [selectedRubricId, setSelectedRubricId] = useState<string>("");
    const selectedRubric = useMemo(
        () => rubrics.find((r) => r.id === selectedRubricId) ?? null,
        [rubrics, selectedRubricId]
    );

    const handleSelectRubric = useCallback((rubricId: string) => {
        setSelectedRubricId(rubricId);
    }, []);

    // ── Criterios (CRUD) ──────────────────────────────────────────────────────
    const [criterionState, criterionDispatch] = useReducer(criterionReducer, initialCriterionState);
    const { createModal: criterionCreateModal, data: criteria } = criterionState;

    const fetchCriteria = useCallback(async () => {
        if (!selectedRubricId) {
            criterionDispatch({ type: "SET_DATA", payload: [] });
            return;
        }
        try {
            const data = await criterionService.getCriterionByRubricId(selectedRubricId);
            criterionDispatch({ type: "SET_DATA", payload: data });
        } catch (e) {
            console.error("Error al cargar criterios", e);
        }
    }, [selectedRubricId]);

    const {
        handleCreate: handleCreateCriterion,
        handleUpdate: handleUpdateCriterion,
        handleDelete: handleDeleteCriterion,
        confirmDelete: confirmDeleteCriterion,
        handleSave: handleSaveCriterion,
    } = useCrud({
        service: criterionService,
        dispatch: criterionDispatch,
        state: criterionState,
        entityName: entityNameCriterion,
        customFetch: fetchCriteria,
    });

    // Recargar criterios cuando cambia la rúbrica seleccionada
    useEffect(() => {
        if (selectedRubricId) fetchCriteria();
        else criterionDispatch({ type: "SET_DATA", payload: [] });
    }, [selectedRubricId, fetchCriteria]);

    // ── Estadísticas de criterios ─────────────────────────────────────────────
    const { totalWeight, remainingWeight, weightVariant, remainingVariant } = useMemo(() => {
        const total = criteria.reduce((acc, c) => acc + (Number(c.weight) || 0), 0);
        const remaining = 100 - total;

        let wVar = "blue";
        if (total === 100) wVar = "success";
        else if (total > 100) wVar = "danger";
        else if (total > 0) wVar = "warning";

        let rVar = "blue";
        if (remaining === 0) rVar = "success";
        else if (remaining < 0) rVar = "danger";
        else rVar = "warning";

        return { totalWeight: total, remainingWeight: remaining, weightVariant: wVar, remainingVariant: rVar };
    }, [criteria]);

    return {
        // Rubric
        rubricState,
        rubricDispatch,
        rubricCreateModal,
        rubrics,
        fetchRubrics,
        handleCreateRubric,
        handleUpdateRubric,
        confirmStatusChange,
        handleSaveRubric,
        handleArchive,
        handlePublish,
        // Selection
        selectedRubricId,
        selectedRubric,
        handleSelectRubric,
        // Criterion
        criterionState,
        criterionDispatch,
        criterionCreateModal,
        criteria,
        fetchCriteria,
        handleCreateCriterion,
        handleUpdateCriterion,
        handleDeleteCriterion,
        confirmDeleteCriterion,
        handleSaveCriterion,
        // Stats
        totalWeight,
        remainingWeight,
        weightVariant,
        remainingVariant,
        // Entity names
        entityNameRubric,
        entityNameCriterion,
    };
}
