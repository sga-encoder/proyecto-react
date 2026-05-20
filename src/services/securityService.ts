import axios from "axios";
import { User } from "../models/Pages/Management/Users/User";
import { StorageProvider } from "../storage/StorageProvider";
import { LocalStorageProvider } from "../storage/LocalStorageProvider";
import { store } from "../store/store";
import { setUser } from "../store/userSlice";
import { userService } from "./Management/Users/userService";
import firebaseAuthService from "./firebaseAuthService";
import { firebasePendingUserService } from "./firebasePendingUserService";
import { firebaseStorageProvider } from "./firebaseStorageProvider";

class SecurityService extends EventTarget {
    private readonly keyToken: string;
    private readonly userKey: string;
    private readonly authTypeKey: string;
    private user: User | null;
    private storage: StorageProvider;
    private authType: "backend" | "firebase" | null;

    constructor(storage: StorageProvider = new LocalStorageProvider()) {
        super();

        this.storage = storage;
        this.keyToken = "token";
        this.userKey = "user";
        this.authTypeKey = "authType";
        this.user = this.loadStoredUser();
        this.authType = (this.storage.getItem(this.authTypeKey) as "backend" | "firebase") || null;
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

    private persistUserSession(user: User, token: string) {
        this.user = user;
        this.storage.setItem(this.keyToken, token);
        this.storage.setItem(this.userKey, JSON.stringify(user));
        store.dispatch(setUser(user));
        return user;
    }

    private async findRegisteredUserByEmail(email?: string | null): Promise<User | null> {
        if (email === undefined || email === null) {
            return null;
        }

        const normalizedEmail = email.trim().toLowerCase();
        const users = await userService.get();

        return users.find((candidate) => candidate.email?.toLowerCase() === normalizedEmail) ?? null;
    }

    private async rejectFirebaseAccess(code: string, message: string): Promise<never> {
        this.user = null;
        this.authType = null;
        this.storage.removeItem(this.keyToken);
        this.storage.removeItem(this.userKey);
        this.storage.removeItem(this.authTypeKey);
        firebaseStorageProvider.clearFirebaseAuth();
        store.dispatch(setUser(null));

        if (firebaseAuthService.isAuthenticated()) {
            try {
                await firebaseAuthService.signOut();
            } catch (signOutError) {
                console.error("Error cerrando sesión Firebase después de denegar acceso:", signOutError);
            }
        }

        const error = new Error(message) as Error & { code: string };
        error.code = code;
        throw error;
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

        const { data } = response.data;
        const userId = data.user.id;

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

    async loginWithGoogle() {
        try {
            const { user, token } = await firebaseAuthService.signInWithGoogle();

            this.authType = "firebase";
            this.storage.setItem(this.authTypeKey, "firebase");
            this.storage.setItem(this.keyToken, token);

            const registeredUser = await this.findRegisteredUserByEmail(user.email);
            if (!registeredUser) {
                await this.rejectFirebaseAccess(
                    "USER_NOT_REGISTERED",
                    "Usuario no registrado en el sistema. Haz Sign Up para continuar."
                );
            }

            if (registeredUser!.code.startsWith("NWU-") || !registeredUser!.is_active) {
                await this.rejectFirebaseAccess(
                    "USER_PENDING_APPROVAL",
                    "Tu usuario está registrado, pero está esperando a que el administrador lo admita."
                );
            }

            firebaseStorageProvider.setFirebaseAuth({
                uid: user.uid,
                email: user.email,
                displayName: user.displayName,
                photoURL: user.photoURL,
                authType: "firebase",
            });

            return this.persistUserSession(registeredUser!, token);
        } catch (error) {
            console.error("Error signing in with Google:", error);
            throw error;
        }
    }

    async loginWithGitHub() {
        try {
            const { user, token } = await firebaseAuthService.signInWithGitHub();

            this.authType = "firebase";
            this.storage.setItem(this.authTypeKey, "firebase");
            this.storage.setItem(this.keyToken, token);

            const registeredUser = await this.findRegisteredUserByEmail(user.email);
            if (!registeredUser) {
                await this.rejectFirebaseAccess(
                    "USER_NOT_REGISTERED",
                    "Usuario no registrado en el sistema. Haz Sign Up para continuar."
                );
            }

            if (registeredUser!.code.startsWith("NWU-") || !registeredUser!.is_active) {
                await this.rejectFirebaseAccess(
                    "USER_PENDING_APPROVAL",
                    "Tu usuario está registrado, pero está esperando a que el administrador lo admita."
                );
            }

            firebaseStorageProvider.setFirebaseAuth({
                uid: user.uid,
                email: user.email,
                displayName: user.displayName,
                photoURL: user.photoURL,
                authType: "firebase",
            });

            return this.persistUserSession(registeredUser!, token);
        } catch (error) {
            console.error("Error signing in with GitHub:", error);
            throw error;
        }
    }

    async registerWithGoogle() {
        try {
            console.log("🔵 Iniciando registro con Google desde securityService...");
            const { user, token } = await firebaseAuthService.signInWithGoogle();
            console.log("✅ Firebase Google auth exitoso. UID:", user.uid, "Email:", user.email);

            const { user: pendingUser, registerPayload } = firebasePendingUserService.createPendingUser(
                "google",
                user.email,
                user.uid,
                user.displayName
            );
            console.log("✅ Usuario pendiente creado:", pendingUser);
            console.log("📦 Payload para backend:", registerPayload);

            this.authType = "firebase";
            this.storage.setItem(this.authTypeKey, "firebase");
            this.storage.setItem(this.keyToken, token);
            console.log("✅ Token guardado en storage");

            firebaseStorageProvider.setFirebaseAuth({
                uid: user.uid,
                email: user.email,
                displayName: user.displayName,
                photoURL: user.photoURL,
                authType: "firebase",
            });
            console.log("✅ Datos Firebase guardados en firebaseStorageProvider");

            console.log("📝 Intentando guardar usuario en la base de datos...");
            const savedUser = await userService.create(registerPayload);
            console.log("✅ Usuario guardado en la base de datos:", savedUser);

            const result = this.persistUserSession(pendingUser, token);
            console.log("✅ Usuario pendiente persistido en sesión:", result);
            return result;
        } catch (error) {
            console.error("❌ Error en registerWithGoogle:", error);
            throw error;
        }
    }

    async registerWithGitHub() {
        try {
            console.log("🔵 Iniciando registro con GitHub desde securityService...");
            const { user, token } = await firebaseAuthService.signInWithGitHub();
            console.log("✅ Firebase GitHub auth exitoso. UID:", user.uid, "Email:", user.email);

            const { user: pendingUser, registerPayload } = firebasePendingUserService.createPendingUser(
                "github",
                user.email,
                user.uid,
                user.displayName
            );
            console.log("✅ Usuario pendiente creado:", pendingUser);
            console.log("📦 Payload para backend:", registerPayload);

            this.authType = "firebase";
            this.storage.setItem(this.authTypeKey, "firebase");
            this.storage.setItem(this.keyToken, token);
            console.log("✅ Token guardado en storage");

            firebaseStorageProvider.setFirebaseAuth({
                uid: user.uid,
                email: user.email,
                displayName: user.displayName,
                photoURL: user.photoURL,
                authType: "firebase",
            });
            console.log("✅ Datos Firebase guardados en firebaseStorageProvider");

            console.log("📝 Intentando guardar usuario en la base de datos...");
            const savedUser = await userService.create(registerPayload);
            console.log("✅ Usuario guardado en la base de datos:", savedUser);

            const result = this.persistUserSession(pendingUser, token);
            console.log("✅ Usuario pendiente persistido en sesión:", result);
            return result;
        } catch (error) {
            console.error("❌ Error en registerWithGitHub:", error);
            throw error;
        }
    }

    logout() {
        this.user = null;
        this.authType = null;

        this.storage.removeItem(this.userKey);
        this.storage.removeItem(this.keyToken);
        this.storage.removeItem(this.authTypeKey);

        firebaseStorageProvider.clearFirebaseAuth();

        if (firebaseAuthService.isAuthenticated()) {
            firebaseAuthService.signOut().catch((err) => console.error("Firebase signout error:", err));
        }

        this.dispatchEvent(new CustomEvent("userChange", { detail: null }));
        store.dispatch(setUser(null));
    }

    isAuthenticated() {
        return this.storage.getItem(this.keyToken) !== null;
    }

    getToken() {
        return this.storage.getItem(this.keyToken);
    }

    getAuthType() {
        return this.authType;
    }
}

export default new SecurityService();