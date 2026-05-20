import { User } from "../../../models/Pages/Management/Users/User";

export type UserRole = "STUDENT" | "TEACHER" | "ADMIN";

class UserApprovalService {
    /**
     * Genera un código único según el rol del usuario
     */
    generateCodeByRole(role: UserRole): string {
        const prefix = this.getPrefixByRole(role);
        const suffix = Math.floor(Math.random() * 1000)
            .toString()
            .padStart(3, "0");
        return `${prefix}-${suffix}`;
    }

    /**
     * Obtiene el prefijo según el rol
     */
    private getPrefixByRole(role: UserRole): string {
        switch (role) {
            case "STUDENT":
                return "STU";
            case "TEACHER":
                return "TCH";
            case "ADMIN":
                return "ADM";
            default:
                return "USR";
        }
    }

    /**
     * Convierte un usuario pendiente (NWU-###) a usuario aprobado
     * con el rol y código correspondiente
     */
    createApprovedUserFromPending(pendingUser: User, newRole: UserRole): User {
        return {
            ...pendingUser,
            code: this.generateCodeByRole(newRole),
            role: newRole,
            is_active: true,
        };
    }

    /**
     * Verifica si un usuario es pendiente (código NWU-###)
     */
    isPendingUser(user: User | null): boolean {
        return user != null && user.code.startsWith("NWU-");
    }

    /**
     * Verifica si un usuario es un usuario fantasma o especial
     */
    isSpecialUser(user: User | null): boolean {
        if (!user) return false;
        return user.code.startsWith("NWU-") || user.code === "GHOST-TCH";
    }
}

export const userApprovalService = new UserApprovalService();
