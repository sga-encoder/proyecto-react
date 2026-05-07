export interface StudyPlanItem {
    id: string;
    career_id: string;
    name: string; // Solo el nombre limpio (ej: "Plan 2024")
    year: number;
    status: 'draft' | 'public' | 'private';
    is_published: boolean;
    version: {
        major: number;
        minor: number;
    };
    subject_id: string;
    suggested_semester: number;
    updated_at?: string;
    created_at?: string;
}

export interface StudyPlan {
    id: string;
    career_id: string;
    name: string;
    year: number;
    status: 'draft' | 'public' | 'private';
    is_published: boolean;
    version: {
        major: number;
        minor: number;
    };
    subject: {
        id: string;
        suggested_semester: number;
    }[];
    updated_at?: string;
    created_at?: string;
}
