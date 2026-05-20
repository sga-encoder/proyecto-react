import { User } from "../../Pages/Management/Users/User";

export interface PendingUserApprovalTableProps {
    onUserApproved?: (user: User) => void;
}
