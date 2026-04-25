export interface User {
    id?: string | number;
    password?: string;
    is_active?: boolean;
    code?: string;
    role?: string;
    token?: string;
    email?: string;
}