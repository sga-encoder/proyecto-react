/* eslint-disable @typescript-eslint/no-explicit-any */
import { useCallback } from "react";

import { UseFilterOptions } from "../models/hooks/useFilter";

/**
 * Hook personalizado para manejar filtrado y búsqueda
 * Proporciona funciones para filtrar datos, buscar y limpiar filtros
 */
export function useFilter({ dispatch }: UseFilterOptions) {
  const handleFilteredData = useCallback(
    (filtered: any[]) => dispatch({ type: "SET_FILTERED_DATA", payload: filtered }),
    [dispatch]
  );

  const handleSearch = useCallback(
    (val: string) => dispatch({ type: "SET_FILTER", field: "search", value: val }),
    [dispatch]
  );

  const handleFilterChange = useCallback(
    (field: any, value: any) => dispatch({ type: "SET_FILTER", field, value }),
    [dispatch]
  );

  const handleClear = useCallback(
    () => dispatch({ type: "RESET_FILTERS" }),
    [dispatch]
  );

  return {
    handleFilteredData,
    handleSearch,
    handleFilterChange,
    handleClear,
  };
}
