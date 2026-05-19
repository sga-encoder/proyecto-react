import { User, RegisterUser } from "./User";

export interface Student extends User {
    role: "STUDENT";
    profile: {
        created_at: string;
        first_name: string;
        id: string;
        identification: string;
        last_name: string;
        updated_at: string;
        user_id: string;
    };
}

export interface RegisterStudent extends RegisterUser {
    role: "STUDENT";
}

export interface StudentWithAllData extends Student {
    registration?: {
        career_id: string;
        academic_status: string;
        admission_period: string;
        id: string;
        career?: {
            id: string;
            name: string;
            code?: string;
        };
    }[];
    enrollment?: {
        subjects: {
            enrollment_id: string;
            group_id: string;
            subject_id: string;
            name: string;
            code: string;
            credits: number;
        }[];
        total_credits: number;
    };
}