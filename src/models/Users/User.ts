import { Role } from "./Role";

export interface User {
    code: string;
    email: string;
    id: string;
    password_hash: string;
    is_active: boolean;
    role: Role["role"];
    created_at?: string;
    updated_at?: string;
}

export interface CreateUser {
    email: string;
    password: string;
    role: Role["role"];
    first_name: string;
    last_name: string;
    identification_number: string;
}

export interface registerUser {
    email: string;
    password: string;
    role: Role["role"];
    first_name: string;
    last_name: string;
    identification: string;
}