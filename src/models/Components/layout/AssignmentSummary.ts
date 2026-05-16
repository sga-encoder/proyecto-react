import { ReactNode } from "react";
import { ColorTokenKey } from "../../../components/ui/utils/variants";

export interface SummaryStat {
    label: string;
    value: ReactNode;
    type?: "stat" | "text" | "badge";
    variant?: ColorTokenKey | string;
    hideOnMobile?: boolean;
}

export interface AssignmentSummaryProps {
    stats: SummaryStat[];
}
