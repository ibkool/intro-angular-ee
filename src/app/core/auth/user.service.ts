import { Injectable, signal } from '@angular/core';

export interface User {
  id: string;
  email: string;
  name: string;
}

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly USER_KEY = 'user_data';

  private _user = signal<User | null>(null);

  readonly user = this._user.asReadonly();

  constructor() {
    // Load user data from localStorage on initialization
    const userData = this.loadUserFromStorage();
    if (userData) {
      this._user.set(userData);
    }
  }

  setUser(user: User): void {
    this._user.set(user);
    this.saveUserToStorage(user);
  }

  clearUser(): void {
    this._user.set(null);
    localStorage.removeItem(this.USER_KEY);
  }

  private loadUserFromStorage(): User | null {
    const userData = localStorage.getItem(this.USER_KEY);
    if (userData) {
      try {
        return JSON.parse(userData);
      } catch {
        return null;
      }
    }
    return null;
  }

  private saveUserToStorage(user: User): void {
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
  }
}

