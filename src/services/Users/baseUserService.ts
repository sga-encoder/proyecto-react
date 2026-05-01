import { BaseService } from "../BaseService";

export class BaseUserService<T, TCreate = Partial<T>>
    extends BaseService<T, TCreate> {
    
    // Aquí puedes añadir métodos específicos para usuarios en el futuro
    // Por ahora hereda todo del BaseService
}
