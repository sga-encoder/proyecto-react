import { Navigate, Outlet } from "react-router";
import { LocalStorageProvider } from "../../storage/LocalStorageProvider";
import { User } from "../../models/Pages/Management/Users/User";

const storage = new LocalStorageProvider();

// Función para obtener el usuario
const getUser = (): User | null => {
    const user = storage.getItem("user");
    if (!user) return null;

    try {
        return JSON.parse(user);
    } catch (error) {
        console.error("Error parsing user data from localStorage:", error);
        return null;
    }
};

import { ProtectedRouteProps } from "../../models/Components/auth/ProtectedRoute";

// Componente de Ruta Protegida
const ProtectedRoute = ({ allowedRoles }: ProtectedRouteProps) => {
    const user = getUser();

    if (!user) {
        return <Navigate to="/auth/signin" replace />;
    }

    if (
        typeof user.code === "string" &&
        (user.code.startsWith("NWU-") || user.code.startsWith("new-user|provider:"))
    ) {
        return (
            <Navigate
                to="/auth/signin"
                replace
                state={{
                    authMessage: "Tu usuario está registrado, pero está esperando a que el administrador lo admita.",
                    authMessageType: "warning",
                }}
            />
        );
    }

    if (allowedRoles && allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
        // Si no tiene permiso, lo enviamos al dashboard genérico o inicio
        return <Navigate to="/home" replace />; 
    }

    return <Outlet />;
};

export default ProtectedRoute;