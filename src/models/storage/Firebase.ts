import { User } from "../Pages/Management/Users/User";
import { RegisterUser } from "../Pages/Management/Users/User";

export type FirebaseProvider = "google" | "github";

export interface FirebasePendingUserData {
    user: User;
    registerPayload: RegisterUser;
}

export interface FirebaseAuthData {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  authType: 'firebase';
}
