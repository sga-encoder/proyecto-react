import { User, RegisterUser } from "./User";

export interface Teacher extends User {
    role: "TEACHER";
    profile: {
        created_at: string;
        first_name: string;
        id: string;
        identification: string;
        last_name: string;
        phone: string | null;
        specialty: string | null;
        updated_at: string;
        user_id: string;
    }
}

export interface RegisterTeacher extends RegisterUser {
    role: "TEACHER";
    specialty: string;
    phone: string;
}