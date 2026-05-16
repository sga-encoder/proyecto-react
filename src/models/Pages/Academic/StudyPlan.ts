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
        code?: string;
        name?: string;
        credits?: number | string;
    }[];
    updated_at?: string;
    created_at?: string;
}


export interface PublishedPlanWarningContext {
    action: 'add' | 'remove' | null;
    data: any; // Aquí 'data' puede ser una materia o información relevante
}

export interface UseStudyPlanActionsProps<S = any, D = any> {
    state: S; 
    dispatch: D;
    selectors: any; 
}
