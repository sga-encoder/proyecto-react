export interface Semester {
    id: string;
    name: string;
    code: string;
    start_date: string;
    end_date: string;
    is_active: boolean;
    // career_id: string;
    created_at: Date;
    updated_at: Date;
}

export interface SemesterCreation {
    // career_id: string;
    name: string;
    code: string;
    start_date: string;
    end_date: string;
    is_active: boolean;
}