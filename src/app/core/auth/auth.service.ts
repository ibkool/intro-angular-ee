import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { tap } from 'rxjs';
import { UserService, User } from './user.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  readonly #http = inject(HttpClient);
  readonly #userService = inject(UserService);
  readonly #AUTH_KEY = 'auth_token';

  #token = signal<string | null>(null);

  readonly token = this.#token.asReadonly();
  readonly user = this.#userService.user;
  readonly isAuthenticated = computed(() => !!this.#token());

  constructor() {
    // Load token from storage on initialization
    const token = this.loadTokenFromStorage();
    if (token) {
      this.#token.set(token);
    }
  }

  // https://reqres.in/
  // Email: eve.holt@reqres.in
  // Password: cityslicka
  login(email: string, password: string) {
    const headers = new HttpHeaders({
      'x-api-key': 'reqres-free-v1',
    });

    return this.#http
      .post<{ token: string }>(`https://reqres.in/api/login`, { email, password }, { headers })
      .pipe(
        tap((res: { token: string }) => {
          this.#token.set(res.token);
          // Create a user object from email
          const user: User = {
            id: '1',
            email,
            name: email.split('@')[0],
          };
          this.#userService.setUser(user);
          this.saveTokenToStorage(res.token);
        }),
      );
  }

  logout() {
    this.#token.set(null);
    this.#userService.clearUser();
    localStorage.removeItem(this.#AUTH_KEY);
  }

  private loadTokenFromStorage(): string | null {
    return localStorage.getItem(this.#AUTH_KEY);
  }

  private saveTokenToStorage(token: string): void {
    localStorage.setItem(this.#AUTH_KEY, token);
  }
}

// export const API_URL =
//   'https://api.example.comhttps://6915f65f465a9144626e6582.mockapi.io/bte/api/v1';

// export const ENDPOINTS = {
//   TRANSACTIONS: '/transactions',
// };
