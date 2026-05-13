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