import axios, { AxiosRequestConfig } from "axios";
import { StorageProvider } from "../../storage/StorageProvider";
import { LocalStorageProvider } from "../../storage/LocalStorageProvider";
import { ICrudService } from "../ICrudService";

export class BaseUserService<T, TCreate = Partial<T>>
    implements ICrudService<T, TCreate> {
    protected apiUrl: string;
    protected storage: StorageProvider;

    constructor(
        apiUrl: string,
        storage: StorageProvider = new LocalStorageProvider()
    ) {
        this.apiUrl = apiUrl;
        this.storage = storage;
    }

    protected getHeaders(): AxiosRequestConfig["headers"] {
        return {
            Authorization: `Bearer ${this.storage.getItem("token")}`,
            "Content-Type": "application/json",
        };
    }

    async get(): Promise<T[]> {
        try {
            const response = await axios.get<{ data: T[] }>(this.apiUrl, {
                headers: this.getHeaders(),
            });
            return response.data.data;
        } catch (error) {
            console.error(`[${this.apiUrl}] Error al obtener lista:`, error);
            return [];
        }
    }

    async getById(id: number | string): Promise<T | null> {
        try {
            const response = await axios.get<{ data: T }>(
                `${this.apiUrl}${id}`,
                { headers: this.getHeaders() }
            );
            return response.data.data;
        } catch (error) {
            console.error(`[${this.apiUrl}] Error al obtener por id ${id}:`, error);
            return null;
        }
    }

    async create(payload: TCreate): Promise<T | null> {
        try {
            const response = await axios.post<T>(this.apiUrl, payload, {
                headers: this.getHeaders(),
            });
            return response.data;
        } catch (error) {
            console.error(`[${this.apiUrl}] Error al crear:`, error);
            return null;
        }
    }

    async update(id: number | string, payload: Partial<T>): Promise<T | null> {
        try {
            const response = await axios.put<T>(
                `${this.apiUrl}${id}`,
                payload,
                { headers: this.getHeaders() }
            );
            return response.data;
        } catch (error) {
            console.error(`[${this.apiUrl}] Error al actualizar ${id}:`, error);
            return null;
        }
    }

    async delete(id: number | string): Promise<boolean> {
        try {
            await axios.delete(`${this.apiUrl}${id}`, {
                headers: this.getHeaders(),
            });
            return true;
        } catch (error) {
            console.error(`[${this.apiUrl}] Error al eliminar ${id}:`, error);
            return false;
        }
    }
}
