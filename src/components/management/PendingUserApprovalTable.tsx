import { useEffect, useState } from "react";
import { User } from "../../models/Pages/Management/Users/User";
import { ColumnConfig } from "../../models/Components/tables/TableComponent";
import { ActionConfig } from "../../models/Components/common/ActionButton";
import { PendingUserApprovalTableProps } from "../../models/Components/management/PendingUserApprovalTable";
import { userService } from "../../services/Management/Users/userService";
import { userApprovalService } from "../../services/Management/Users/userApprovalService";
import TableComponent from "../tables/TableComponent";
import { CheckLineIcon, UserIcon, BoltIcon } from "../../icons";
import { toast } from "sonner";

export default function PendingUserApprovalTable({ onUserApproved }: PendingUserApprovalTableProps) {
    const [pendingUsers, setPendingUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(false);
    const [approvingUserId, setApprovingUserId] = useState<string | null>(null);

    useEffect(() => {
        loadPendingUsers();
    }, []);

    const loadPendingUsers = async () => {
        setLoading(true);
        try {
            const users = await userService.getPendingApprovalUsers();
            console.log("✅ Usuarios pendientes cargados:", users);
            setPendingUsers(users);
        } catch (error) {
            console.error("❌ Error al cargar usuarios pendientes:", error);
            toast.error("Error al cargar usuarios pendientes");
        } finally {
            setLoading(false);
        }
    };

    const approveUserWithRole = async (user: User, role: "STUDENT" | "TEACHER" | "ADMIN") => {
        setApprovingUserId(user.id);
        try {
            console.log(`🔄 Aprobando usuario ${user.id} con rol ${role}...`);
            
            const approvedUser = userApprovalService.createApprovedUserFromPending(user, role);
            console.log("✅ Usuario aprobado:", approvedUser);

            // Actualizar el usuario en la base de datos
            const updatedUser = await userService.update(user.id, {
                code: approvedUser.code,
                role: approvedUser.role,
                is_active: true,
            });

            console.log("✅ Usuario actualizado en la BD:", updatedUser);
            
            toast.success(`Usuario aprobado como ${role === "STUDENT" ? "Estudiante" : role === "TEACHER" ? "Profesor" : "Administrador"}`);
            
            // Eliminar de la lista y notificar
            setPendingUsers(pendingUsers.filter(u => u.id !== user.id));
            if (onUserApproved) {
                onUserApproved(approvedUser);
            }
            
            loadPendingUsers(); // Recargar la lista
        } catch (error) {
            console.error("❌ Error al aprobar usuario:", error);
            toast.error("Error al aprobar usuario");
        } finally {
            setApprovingUserId(null);
        }
    };

    const columns: ColumnConfig[] = [
        { label: "Código", key: "code", type: "text" },
        { label: "Email", key: "email", type: "text" },
        {
            label: "Estado",
            key: "is_active",
            type: "status",
            render: () => ({
                status: "PENDIENTE",
                textLogic: () => "Pendiente de aprobación",
                statusLogic: () => "warning",
            }),
        },
    ];

    const actions: ActionConfig<User>[] = [
        {
            name: "Estudiante",
            icon: <UserIcon />,
            onAction: (user) => approveUserWithRole(user, "STUDENT"),
            disabled: (user) => approvingUserId === user.id,
        },
        {
            name: "Profesor",
            icon: <CheckLineIcon />,
            onAction: (user) => approveUserWithRole(user, "TEACHER"),
            disabled: (user) => approvingUserId === user.id,
        },
        {
            name: "Admin",
            icon: <BoltIcon />,
            onAction: (user) => approveUserWithRole(user, "ADMIN"),
            disabled: (user) => approvingUserId === user.id,
        },
     
    ];

    if (loading && pendingUsers.length === 0) {
        return <div className="text-center py-8 text-sm text-gray-500">Cargando usuarios pendientes...</div>;
    }

    if (pendingUsers.length === 0) {
        return (
            <div className="text-center py-8 text-sm text-gray-500">
                No hay usuarios pendientes de aprobación
            </div>
        );
    }

    return (
        <TableComponent
            columns={columns}
            data={pendingUsers}
            pagination={true}
            maxRows={8}
            actions={actions}
        />
    );
}
