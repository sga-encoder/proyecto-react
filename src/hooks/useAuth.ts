import { useSelector } from "react-redux";
import { RootState } from "../store/store";
import { LocalStorageProvider } from "../storage/LocalStorageProvider";

export const useAuth = () => {
    // Primero intenta leer de Redux
    const user = useSelector((state: RootState) => state.user.user);
    
    // Si Redux está vacío, intenta leer de localStorage (fallback)
    let finalUser = user;
    if (!finalUser) {
        try {
            const storage = new LocalStorageProvider();
            const storedUser = storage.getItem("user");
            if (storedUser) {
                finalUser = JSON.parse(storedUser);
                console.log("useAuth: Usuario recuperado de localStorage:", finalUser);
            }
        } catch (error) {
            console.error("useAuth: Error al leer de localStorage:", error);
        }
    } else {
        console.log("useAuth: Usuario desde Redux:", finalUser);
    }
    
    const isAuthenticated = !!finalUser;
    const token = new LocalStorageProvider().getItem("token");

    console.log("useAuth - isAuthenticated:", isAuthenticated, "user:", finalUser);

    return {
        user: finalUser,
        isAuthenticated,
        token,
    };
};
