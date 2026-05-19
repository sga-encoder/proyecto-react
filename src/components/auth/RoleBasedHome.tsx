import { Navigate } from "react-router";
import { LocalStorageProvider } from "../../storage/LocalStorageProvider";
import AdminHome from "../../pages/Dashboard/AdminHome";
import TeacherHome from "../../pages/Dashboard/TeacherHome";
import StudentHome from "../../pages/Dashboard/StudentHome";

const storage = new LocalStorageProvider();

/**
 * Renderiza el dashboard correcto según el rol del usuario autenticado.
 * Si no hay usuario, redirige a signin.
 */
export default function RoleBasedHome() {
  const stored = storage.getItem("user");
  if (!stored) return <Navigate to="/auth/signin" replace />;

  const user = JSON.parse(stored);

  if (user.role === "ADMIN") return <AdminHome />;
  if (user.role === "TEACHER") return <TeacherHome />;
  if (user.role === "STUDENT") return <StudentHome />;

  // Fallback para roles no contemplados
  return <Navigate to="/auth/signin" replace />;
}
