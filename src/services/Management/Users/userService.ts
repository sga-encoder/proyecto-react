import axios from "axios";
import { User, RegisterUser } from "../../../models/Pages/Management/Users/User";
import { BaseUserService } from "./baseUserService";

class UserService extends BaseUserService<User, RegisterUser> {
    constructor() {
        super("/api/users/");
    }

    /** Búsqueda por nombre o identificación */
    async search(
        identification?: string,
        first_name?: string
    ): Promise<User[]> {
        try {
            const response = await axios.get<User[]>(
                `${this.apiUrl}search`,
                {
                    params: { identification, first_name },
                    headers: this.getHeaders(),
                }
            );
            return response.data;
        } catch (error) {
            console.error("Error al buscar usuarios:", error);
            return [];
        }
    }

    /** Desactivar usuario */
    async deactivate(id: number | string): Promise<User | null> {
        try {
            const response = await axios.post<User>(
                `${this.apiUrl}${id}/deactivate`,
                null,
                { headers: this.getHeaders() }
            );
            return response.data;
        } catch (error) {
            console.error("Error al desactivar usuario:", error);
            return null;
        }
    }
}

export const userService = new UserService();
