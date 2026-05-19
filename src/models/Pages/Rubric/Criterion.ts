import { Scale } from "./Scale";

export interface Criterion {
    created_at: string;
    description: string;
    id: string;
    name: string;
    rubric_id: string;
    updated_at: string;
    weight: number;
    scales?: Scale[];
}