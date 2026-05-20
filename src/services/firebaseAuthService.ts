import {
  signInWithPopup,
  signOut,
  GoogleAuthProvider,
  GithubAuthProvider,
  User,
  getIdToken,
  onAuthStateChanged,
  Auth,
} from 'firebase/auth';
import { auth } from '../config/firebase.config';

class FirebaseAuthService {
  private googleProvider: GoogleAuthProvider;
  private githubProvider: GithubAuthProvider;
  private auth: Auth;

  constructor() {
    this.auth = auth;
    this.googleProvider = new GoogleAuthProvider();
    this.githubProvider = new GithubAuthProvider();
  }

  private getAuthErrorMessage(error: any, providerLabel: string): string {
    switch (error?.code) {
      case 'auth/operation-not-allowed':
        return `${providerLabel} no está habilitado en Firebase Auth. Activa el proveedor en Firebase Console y verifica los dominios autorizados.`;
      case 'auth/unauthorized-domain':
        return `El dominio actual no está autorizado en Firebase Auth. Agrega localhost y tu dominio en Firebase Console.`;
      case 'auth/popup-blocked':
        return `El navegador bloqueó la ventana emergente de ${providerLabel}. Permite popups e inténtalo de nuevo.`;
      case 'auth/popup-closed-by-user':
        return 'Sign in cancelled';
      default:
        return error?.message || `Error signing in with ${providerLabel}`;
    }
  }

  async signInWithGoogle() {
    try {
      const result = await signInWithPopup(this.auth, this.googleProvider);
      return {
        user: result.user,
        token: await result.user.getIdToken(),
      };
    } catch (error: any) {
      throw new Error(this.getAuthErrorMessage(error, 'Google'));
    }
  }

  async signInWithGitHub() {
    try {
      const result = await signInWithPopup(this.auth, this.githubProvider);
      return {
        user: result.user,
        token: await result.user.getIdToken(),
      };
    } catch (error: any) {
      throw new Error(this.getAuthErrorMessage(error, 'GitHub'));
    }
  }

  async getCurrentUser(): Promise<User | null> {
    return new Promise((resolve) => {
      const unsubscribe = onAuthStateChanged(this.auth, (user) => {
        unsubscribe();
        resolve(user);
      });
    });
  }

  async getIdToken(): Promise<string | null> {
    const user = this.auth.currentUser;
    if (!user) return null;
    return await getIdToken(user);
  }

  async signOut() {
    try {
      await signOut(this.auth);
    } catch (error: any) {
      throw new Error(error.message || 'Error signing out');
    }
  }

  isAuthenticated(): boolean {
    return !!this.auth.currentUser;
  }
}

export default new FirebaseAuthService();
