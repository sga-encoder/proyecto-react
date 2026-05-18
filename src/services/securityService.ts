import axios from "axios";
import { User } from "../models/Pages/Management/Users/User";
import { StorageProvider } from "../storage/StorageProvider";
import { LocalStorageProvider } from "../storage/LocalStorageProvider";
import { store } from "../store/store";
import { setUser } from "../store/userSlice";
import { userService } from "./Management/Users/userService";


class SecurityService extends EventTarget {
    private readonly keyToken: string;
    private readonly userKey: string;
    private user: User | null;
    private storage: StorageProvider;

    constructor(storage: StorageProvider = new LocalStorageProvider()) {
        super();

        this.storage = storage;
        this.keyToken = "token";
        this.userKey = "user";
        this.user = this.loadStoredUser();
    }

    private loadStoredUser(): User | null {
        const storedUser = this.storage.getItem(this.userKey);

        if (!storedUser) {
            return null;
        }

        try {
            return JSON.parse(storedUser);
        } catch (error) {
            console.error("Error parsing stored user:", error);
            this.storage.removeItem(this.userKey);
            return null;
        }
    }

    async login(user: User) {
        console.log("llamando api /api/auth/login");
        const response = await axios.post(`/api/auth/login`, user, {
            headers: {
                "Content-Type": "application/json",
            },
        });
        if (response.status !== 200) {
            throw new Error(`Login failed with status ${response.status}`);
        }

        // 🔍 DEBUG: Ver toda la respuesta

        const { data } = response.data; // Extrae response.data.data

        const userId = data.user.id;

        // Ajusta esto según la estructura real de la respuesta


        if (data?.access_token) {
            console.log("✅ Guardando token:", data.access_token);
            this.storage.setItem(this.keyToken, data.access_token);
        } else {
            console.warn("⚠️ NO HAY ACCESS_TOKEN en la respuesta");
        }
        return userService.getById(userId).then((userData) => {
            console.log("✅ Usuario obtenido después del login:", userData);
            this.user = userData;
            this.storage.setItem(this.userKey, JSON.stringify(userData));
            store.dispatch(setUser(userData));
            return userData;
        });
    }

    getUser() {
        return this.user;
    }

    logout() {
        this.user = null;

        this.storage.removeItem(this.userKey);
        this.storage.removeItem(this.keyToken);

        this.dispatchEvent(new CustomEvent("userChange", { detail: null }));
        store.dispatch(setUser(null));
    }

    isAuthenticated() {
        return this.storage.getItem(this.keyToken) !== null;
    }

    getToken() {
        return this.storage.getItem(this.keyToken);
    }
}

export default new SecurityService();