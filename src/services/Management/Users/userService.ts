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

    /** Obtener usuarios pendientes de aprobación (código NWU-###) */
    async getPendingApprovalUsers(): Promise<User[]> {
        try {
            const allUsers = await this.get();
            return allUsers.filter((user: any) => user.code && user.code.startsWith("NWU-"));
        } catch (error) {
            console.error("Error al obtener usuarios pendientes:", error);
            return [];
        }
    }

    /** Obtener usuarios sin los que son especiales (NWU-###, GHOST-TCH) */
    async getRegularUsers(): Promise<User[]> {
        try {
            const allUsers = await this.get();
            return allUsers.filter((user: any) => 
                user.code && 
                !user.code.startsWith("NWU-") && 
                user.code !== "GHOST-TCH"
            );
        } catch (error) {
            console.error("Error al obtener usuarios regulares:", error);
            return [];
        }
    }
}

export const userService = new UserService();
