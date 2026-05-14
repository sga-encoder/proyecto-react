import { BaseService } from "../../BaseService";
import axios  from "axios";


export class BaseUserService<T, TCreate = Partial<T>>
    extends BaseService<T, TCreate> {
    
    // Aquí puedes añadir métodos específicos para usuarios en el futuro
    // Por ahora hereda todo del BaseService
    async searchByIdentification(identification?: string): Promise<T[]> {
        try {
            const response = await axios.get<any>(`${this.apiUrl}/search`, {
                headers: this.getHeaders(),
                params: {
                    identification,
                },
            });
            // El backend devuelve { message: "...", data: [...] }
            return Array.isArray(response.data) ? response.data : (response.data?.data || []);
        } catch (error) {
            this.handleError(error, "buscar");
        }
    }
}
