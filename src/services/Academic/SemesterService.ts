import { ICrudService } from "../ICrudService";
import { Semester, SemesterCreation } from "../../models/Academic/Semester";
import { StorageProvider } from "../../storage/StorageProvider";
import { LocalStorageProvider } from "../../storage/LocalStorageProvider";
import axios, { AxiosRequestConfig } from "axios";

class SemesterService implements ICrudService<Semester> {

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

    async get(): Promise<Semester[]> {
        try {
            const response = await axios.get<{ data: Semester[] }>(this.apiUrl, {
                headers: this.getHeaders(),
            });
            return response.data.data;
        } catch (error) {
            if (axios.isAxiosError(error)) {
                const serverMessage = error.response?.data?.message || error.message;
                console.error(`[${this.apiUrl}] Error al obtener lista:`, serverMessage);
                throw error;
            }
            console.error(`[${this.apiUrl}] Error desconocido:`, error);
            throw error;
        }
    }

    async getById(id: number | string): Promise<Semester | null> {
        try {
            const response = await axios.get<{ data: Semester }>(
                `${this.apiUrl}${id}`,
                { headers: this.getHeaders() }
            );
            return response.data.data;
        } catch (error) {
            if (axios.isAxiosError(error)) {
                const serverMessage = error.response?.data?.message || error.message;
                console.error(`[${this.apiUrl}] Error al obtener por id ${id}:`, serverMessage);
                throw error;
            }
            console.error(`[${this.apiUrl}] Error desconocido:`, error);
            throw error;
        }
    }

    async create(payload: SemesterCreation): Promise<Semester | null> {
        try {
            const response = await axios.post<Semester>(this.apiUrl, payload, {
                headers: this.getHeaders(),
            });
            return response.data;
        } catch (error) {
            if (axios.isAxiosError(error)) {
                const serverMessage = error.response?.data?.message || error.message;
                console.error(`[${this.apiUrl}] Error al crear:`, serverMessage);
                throw error;
            }
            console.error(`[${this.apiUrl}] Error desconocido:`, error);
            throw error;
        }
    }

    async update(id: number | string, payload: Partial<Semester>): Promise<Semester | null> {
        try {
            const response = await axios.put<Semester>(
                `${this.apiUrl}/${id}`,
                payload,
                { headers: this.getHeaders() }
            );
            return response.data;
        } catch (error) {
            if (axios.isAxiosError(error)) {
                const serverMessage = error.response?.data?.message || error.message;
                console.error(`[${this.apiUrl}] Error al actualizar ${id}:`, serverMessage);
                throw error;
            }
            console.error(`[${this.apiUrl}] Error desconocido:`, error);
            throw error;
        }
    }

    async delete(id: number | string): Promise<boolean> {
        try {
            await axios.delete(`${this.apiUrl}/${id}`, {
                headers: this.getHeaders(),
            });
            return true;
        } catch (error) {
            if (axios.isAxiosError(error)) {
                const serverMessage = error.response?.data?.message || error.message;
                console.error(`[${this.apiUrl}] Error al eliminar ${id}:`, serverMessage);
                throw error;
            }
            console.error(`[${this.apiUrl}] Error desconocido:`, error);
            throw error;
        }
    }
}

export const semesterService = new SemesterService("/api/academic/semesters");