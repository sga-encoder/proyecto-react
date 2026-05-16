import { ReactNode } from "react";

export interface ModalConfig<T> {
    isOpen: boolean;
    item?: T | null;
    title?: string;
    question?: string;
    getDescription?: (item: T | null) => string;
    description?: string; // Static description fallback
    onConfirm: (item: T | null) => void;
    confirmLabel?: string;
    icon?: ReactNode;
}

export interface AssignmentModalsContainerProps<T = any> {
    deleteConfig?: ModalConfig<T>;
    onCloseDelete?: () => void;
    
    statusConfig?: ModalConfig<T>;
    onCloseStatus?: () => void;

    children?: ReactNode;
}
