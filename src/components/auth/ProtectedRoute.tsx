import { Navigate, Outlet } from "react-router";
import { LocalStorageProvider } from "../../storage/LocalStorageProvider";

const storage = new LocalStorageProvider();

// Función para verificar si el usuario está autenticado
const isAuthenticated = () => {
    const user = storage.getItem("user");
    // console.log("isAuthenticated - user from localStorage:", user);

    if (!user) return false;

    try {
        const parsedUser = JSON.parse(user);
        return !!parsedUser;
    } catch (error) {
        console.error("Error parsing user data from localStorage:", error);
        return false;
    }
};

// Componente de Ruta Protegida
const ProtectedRoute = () => {
    return isAuthenticated() ? <Outlet /> : <Navigate to="/auth/signin" replace />;
};

export default ProtectedRoute;