/**
 * Contrato genérico para servicios CRUD.
 * @template T        Tipo del recurso (ej. User, Student, Teacher)
 * @template TCreate  Tipo del payload de creación (por defecto Partial<T>)
 */
export interface ICrudService<T, TCreate = Partial<T>> {
    /** Devuelve todos los registros */
    get(): Promise<T[]>;

    /** Devuelve un registro por su id */
    getById(id: number | string): Promise<T | null>;

    /** Crea un nuevo registro */
    create(payload: TCreate): Promise<T | null>;

    /** Actualiza un registro existente */
    update(id: number | string, payload: Partial<T>): Promise<T | null>;

    /** Elimina un registro por su id */
    delete(id: number | string): Promise<boolean>;
}
