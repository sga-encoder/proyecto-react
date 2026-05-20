import { User, RegisterUser } from "../models/Pages/Management/Users/User";
import { FirebaseProvider, FirebasePendingUserData } from "../models/storage/Firebase";

class FirebasePendingUserService {
    private generatePendingCode(): string {
        const suffix = Math.floor(Math.random() * 1000)
            .toString()
            .padStart(3, "0");

        return `NWU-${suffix}`;
    }

    private extractNameFromEmail(email: string): { firstName: string; lastName: string } {
        const parts = email.split('@')[0].split('.');
        return {
            firstName: parts[0]?.charAt(0).toUpperCase() + parts[0]?.slice(1) || 'Pending',
            lastName: parts[1]?.charAt(0).toUpperCase() + parts[1]?.slice(1) || 'User',
        };
    }

    createPendingUser(provider: FirebaseProvider, email: string | null, providerSeed: string, displayName?: string | null): FirebasePendingUserData {
        const code = this.generatePendingCode();
        const safeEmail = email ?? "";
        
        let firstName = 'Pending';
        let lastName = 'User';
        
        if (displayName) {
            const nameParts = displayName.trim().split(' ');
            firstName = nameParts[0] || 'Pending';
            lastName = nameParts.slice(1).join(' ') || 'User';
        } else {
            const { firstName: fn, lastName: ln } = this.extractNameFromEmail(safeEmail);
            firstName = fn;
            lastName = ln;
        }

        console.log(`🔧 [FirebasePendingUserService] Creando usuario pendiente: provider=${provider}, email=${safeEmail}, code=${code}, name=${firstName} ${lastName}`);
        
        const user: User = {
            id: "",
            code: code,
            email: safeEmail,
            password_hash: `${provider}:${providerSeed}`,
            is_active: false,
            role: "STUDENT",
            created_at: undefined,
            updated_at: undefined,
        };

        const registerPayload: RegisterUser = {
            code: code,
            email: safeEmail,
            password: `${provider}:${providerSeed}`,
            role: "STUDENT",
            first_name: firstName,
            last_name: lastName,
            identification: `${provider}:${providerSeed}`,
        };

        return {
            user,
            registerPayload,
        };
    }
}

export const firebasePendingUserService = new FirebasePendingUserService();
