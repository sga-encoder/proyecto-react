export type BaseFilterState = {
    search: string;
    status: string;
    [key: string]: string; // Permite filtros adicionales
};

export type BaseState<T, TSelect = T, F = BaseFilterState> = {
    data: T[];
    filteredData: T[];
    filters: F;
    createModal: {
        isOpen: boolean;
        selectedItem: TSelect | null;
    };
    statusModal: {
        isOpen: boolean;
        item: T | null;
    };
    deleteModal: {
        isOpen: boolean;
        item: T | null;
    };
    viewModal: {
        isOpen: boolean;
        item: TSelect | null;
    };
};

export type BaseAction<T, TSelect = T, F = BaseFilterState> =
    | { type: "SET_DATA"; payload: T[] }
    | { type: "SET_FILTERED_DATA"; payload: T[] }
    | { type: "SET_FILTER"; field: keyof F; value: string }
    | { type: "RESET_FILTERS" }
    | { type: "OPEN_CREATE_MODAL"; payload?: TSelect | null }
    | { type: "CLOSE_CREATE_MODAL" }
    | { type: "OPEN_STATUS_MODAL"; payload: T }
    | { type: "CLOSE_STATUS_MODAL" }
    | { type: "OPEN_DELETE_MODAL"; payload: T }
    | { type: "CLOSE_DELETE_MODAL" }
    | { type: "OPEN_VIEW_MODAL"; payload: TSelect }
    | { type: "CLOSE_VIEW_MODAL" };

/**
 * Factoría de Reducers para CRUD estándar
 */
export function createBaseReducer<T, TSelect = T, F = BaseFilterState>(
    initialFilters: F
) {
    const initialState: BaseState<T, TSelect, F> = {
        data: [],
        filteredData: [],
        filters: initialFilters,
        createModal: { isOpen: false, selectedItem: null },
        statusModal: { isOpen: false, item: null },
        deleteModal: { isOpen: false, item: null },
        viewModal: { isOpen: false, item: null },
    };

    const reducer = (
        state: BaseState<T, TSelect, F>,
        action: BaseAction<T, TSelect, F>
    ): BaseState<T, TSelect, F> => {
        switch (action.type) {
            case "SET_DATA":
                return { ...state, data: action.payload };

            case "SET_FILTERED_DATA":
                return { ...state, filteredData: action.payload };

            case "SET_FILTER":
                return {
                    ...state,
                    filters: { ...state.filters, [action.field]: action.value },
                };

            case "RESET_FILTERS":
                return {
                    ...state,
                    filters: initialFilters,
                };

            case "OPEN_CREATE_MODAL":
                return {
                    ...state,
                    createModal: { isOpen: true, selectedItem: action.payload ?? null },
                };

            case "CLOSE_CREATE_MODAL":
                return {
                    ...state,
                    createModal: { ...state.createModal, isOpen: false },
                };

            case "OPEN_STATUS_MODAL":
                return {
                    ...state,
                    statusModal: { isOpen: true, item: action.payload },
                };

            case "CLOSE_STATUS_MODAL":
                return {
                    ...state,
                    statusModal: { ...state.statusModal, isOpen: false },
                };

            case "OPEN_DELETE_MODAL":
                return {
                    ...state,
                    deleteModal: { isOpen: true, item: action.payload },
                };

            case "CLOSE_DELETE_MODAL":
                return {
                    ...state,
                    deleteModal: { ...state.deleteModal, isOpen: false },
                };

            case "OPEN_VIEW_MODAL":
                return {
                    ...state,
                    viewModal: { isOpen: true, item: action.payload },
                };

            case "CLOSE_VIEW_MODAL":
                return {
                    ...state,
                    viewModal: { isOpen: false, item: null },
                };

            default:
                return state;
        }
    };

    return { initialState, reducer };
}
