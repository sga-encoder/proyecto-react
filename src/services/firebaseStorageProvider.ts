import { StorageProvider } from '../storage/StorageProvider';
import { FirebaseAuthData } from '../models/storage/Firebase';

export class FirebaseStorageProvider implements StorageProvider {
  private prefix = 'firebase_';

  setItem(key: string, value: string): void {
    localStorage.setItem(`${this.prefix}${key}`, value);
  }

  getItem(key: string): string | null {
    return localStorage.getItem(`${this.prefix}${key}`);
  }

  removeItem(key: string): void {
    localStorage.removeItem(`${this.prefix}${key}`);
  }

  clear(): void {
    Object.keys(localStorage).forEach((key) => {
      if (key.startsWith(this.prefix)) {
        localStorage.removeItem(key);
      }
    });
  }

  setFirebaseAuth(data: FirebaseAuthData): void {
    this.setItem('authData', JSON.stringify(data));
    this.setItem('authType', 'firebase');
  }

  getFirebaseAuth(): FirebaseAuthData | null {
    const data = this.getItem('authData');
    if (!data) return null;
    try {
      return JSON.parse(data);
    } catch {
      return null;
    }
  }

  clearFirebaseAuth(): void {
    this.removeItem('authData');
    this.removeItem('authType');
  }
}

export const firebaseStorageProvider = new FirebaseStorageProvider();
