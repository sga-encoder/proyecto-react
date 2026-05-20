import { useCallback, useEffect } from "react";
import { useNavigate } from "react-router";
import { toast } from "../components/ui/toast/Toaster";

import { CrudOptions } from "../models/hooks/useCrud";

/**
 * Hook genérico para manejar operaciones CRUD estándar
 */
export function useCrud({ 
  service, 
  dispatch, 
  state, 
  entityName = "Elemento",
  onLoad = false,
  customFetch,
  transformUpdateData,
  onBeforeStatusChange,
  viewPath
}: CrudOptions) {
  const { statusModal, deleteModal } = state;
  const navigate = useNavigate();

  const fetchData = useCallback(async () => {
    if (customFetch) {
      await customFetch();
      return;
    }
    try {
      const data = await service.get();
      dispatch({ type: "SET_DATA", payload: data });
      return data;
    } catch (error: any) {
      console.error(`Error al cargar ${entityName}:`, error);
      toast.error(`Error al cargar ${entityName}`);
    }
  }, [service, dispatch, entityName, customFetch]);

  // Auto-fetch on mount cuando onLoad es true
  useEffect(() => {
    if (onLoad) fetchData();
  }, [onLoad, fetchData]);

  const handleCreate = useCallback(() => {
    dispatch({ type: "OPEN_CREATE_MODAL" });
  }, [dispatch]);

  const handleUpdate = useCallback((item: any) => {
    const payload = transformUpdateData ? transformUpdateData(item) : item;
    dispatch({ type: "OPEN_CREATE_MODAL", payload });
  }, [dispatch, transformUpdateData]);

  const handleStatus = useCallback((item: any) => {
    dispatch({ type: "OPEN_STATUS_MODAL", payload: item });
  }, [dispatch]);

  const handleDelete = useCallback((item: any) => {
    dispatch({ type: "OPEN_DELETE_MODAL", payload: item });
  }, [dispatch]);

  const confirmStatusChange = useCallback(async () => {
    if (!statusModal.item) return;
    try {
      const newStatus = !statusModal.item.is_active;
      if (onBeforeStatusChange) {
        const canProceed = await onBeforeStatusChange(statusModal.item, newStatus);
        if (!canProceed) {
          dispatch({ type: "CLOSE_STATUS_MODAL" });
          return;
        }
      }
      await service.update(statusModal.item.id, { is_active: newStatus });
      dispatch({ type: "CLOSE_STATUS_MODAL" });
      toast.success(`${entityName} ${newStatus ? "activado/a" : "desactivado/a"} correctamente`);
      await fetchData();
    } catch (error: any) {
      console.error(`Error al cambiar estado de ${entityName}:`, error);
      toast.error(error.response?.data?.message || `Error al cambiar el estado de ${entityName}`);
    }
  }, [service, dispatch, statusModal.item, entityName, fetchData, onBeforeStatusChange]);

  const confirmDelete = useCallback(async () => {
    if (!deleteModal.item) return;
    try {
      await service.delete(deleteModal.item.id);
      dispatch({ type: "CLOSE_DELETE_MODAL" });
      toast.success(`${entityName} eliminado/a correctamente`);
      await fetchData();
    } catch (error: any) {
      console.error(`Error al eliminar ${entityName}:`, error);
      toast.error(error.response?.data?.message || `Error al eliminar ${entityName}`);
    }
  }, [service, dispatch, deleteModal.item, entityName, fetchData]);

  const handleView = useCallback((item: any) => {
    if (viewPath) {
      const path = typeof viewPath === "function" ? viewPath(item) : `${viewPath}/${item.id}`;
      navigate(path);
    } else {
      dispatch({ type: "OPEN_VIEW_MODAL", payload: item });
    }
  }, [dispatch, navigate, viewPath]);

  const handleSave = useCallback(async (values: any) => {
    const isUpdate = !!state.createModal.selectedItem;
    const id = state.createModal.selectedItem?.id;
    
    try {
      let response;
      if (isUpdate && id) {
        response = await service.update(id, values);
      } else {
        response = await service.create(values);
      }

      if (response) {
        toast.success(`${entityName} ${isUpdate ? "actualizado/a" : "creado/a"} correctamente`);
        dispatch({ type: "CLOSE_CREATE_MODAL" });
        await fetchData();
      }
    } catch (error: any) {
      console.error(`[useCrud] Error al guardar ${entityName}:`, error);
      const errorMessage = error.response?.data?.message || `Error al guardar ${entityName}`;
      toast.error(errorMessage);
    }
  }, [service, dispatch, state.createModal.selectedItem, entityName, fetchData]);

  return {
    fetchData,
    handleCreate,
    handleUpdate,
    handleStatus,
    handleDelete,
    handleView,
    confirmStatusChange,
    confirmDelete,
    handleSave,
  };
}
