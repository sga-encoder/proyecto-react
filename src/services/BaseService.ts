/* eslint-disable @typescript-eslint/no-explicit-any */
import axios, { AxiosRequestConfig } from "axios";
import { StorageProvider } from "../storage/StorageProvider";
import { LocalStorageProvider } from "../storage/LocalStorageProvider";
import { ICrudService } from "./ICrudService";

export class BaseService<T, TCreate = Partial<T>> implements ICrudService<T, TCreate> {
    protected apiUrl: string;
    protected storage: StorageProvider;

    constructor(
        apiUrl: string,
        storage: StorageProvider = new LocalStorageProvider()
    ) {
        // Quitamos el slash forzado para evitar problemas de 404 en el listado
        this.apiUrl = apiUrl;
        this.storage = storage;
    }

    protected getHeaders(): AxiosRequestConfig["headers"] {
        return {
            Authorization: `Bearer ${this.storage.getItem("token")}`,
            "Content-Type": "application/json",
        };
    }

    /**
     * Construye la URL para un recurso específico asegurando un único slash
     */
    protected getUrlWithId(id: number | string): string {
        const baseUrl = this.apiUrl.endsWith("/") ? this.apiUrl.slice(0, -1) : this.apiUrl;
        return `${baseUrl}/${id}`;
    }

    protected handleError(error: any, action: string, id?: string | number): never {
        if (axios.isAxiosError(error)) {
            const serverMessage = error.response?.data?.message || error.message;
            console.error(`[${this.apiUrl}] Error al ${action}${id ? ` ${id}` : ""}:`, serverMessage);
            throw error;
        }
        console.error(`[${this.apiUrl}] Error desconocido al ${action}:`, error);
        throw error;
    }

    async get(): Promise<T[]> {
        try {
            const response = await axios.get<{ data: T[] }>(this.apiUrl, {
                headers: this.getHeaders(),
            });
            return Array.isArray(response.data) ? response.data : (response.data as any).data || [];
        } catch (error) {
            this.handleError(error, "obtener lista");
        }
    }

    async getById(id: number | string): Promise<T | null> {
        try {
            const response = await axios.get<{ data: T }>(
                this.getUrlWithId(id),
                { headers: this.getHeaders() }
            );
            return (response.data as any).data || response.data;
        } catch (error) {
            this.handleError(error, "obtener por id", id);
        }
    }

    async getOnlyActive(): Promise<T[]> {
        try {
            const response = await this.get()
            return response.filter((item: any) => item.is_active);
            
        } catch (error) {
            this.handleError(error, "obtener solo activos");
        }
    }

    async create(payload: TCreate): Promise<T | null> {
        try {
            const response = await axios.post<any>(this.apiUrl, payload, {
                headers: this.getHeaders(),
            });
            return response.data?.data || response.data;
        } catch (error) {
            this.handleError(error, "crear");
        }
    }

    async update(id: number | string, payload: Partial<T>): Promise<T | null> {
        try {
            const response = await axios.put<any>(
                this.getUrlWithId(id),
                payload,
                { headers: this.getHeaders() }
            );
            return response.data?.data || response.data;
        } catch (error) {
            this.handleError(error, "actualizar", id);
        }
    }

    async delete(id: number | string): Promise<boolean> {
        try {
            await axios.delete(this.getUrlWithId(id), {
                headers: this.getHeaders(),
            });
            return true;
        } catch (error) {
            this.handleError(error, "eliminar", id);
        }
    }
}
