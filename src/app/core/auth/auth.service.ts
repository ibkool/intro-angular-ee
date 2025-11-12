import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { tap } from 'rxjs';
import { UserService, User } from './user.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly userService = inject(UserService);
  private readonly AUTH_KEY = 'auth_token';

  private _token = signal<string | null>(null);

  readonly token = this._token.asReadonly();
  readonly user = this.userService.user;
  readonly isAuthenticated = computed(() => !!this._token());

  constructor() {
    // Load token from storage on initialization
    const token = this.loadTokenFromStorage();
    if (token) {
      this._token.set(token);
    }
  }

  // https://reqres.in/
  // Email: eve.holt@reqres.in
  // Password: cityslicka
  login(email: string, password: string) {
    const headers = new HttpHeaders({
      'x-api-key': 'reqres-free-v1',
    });

    return this.http
      .post<{ token: string }>(`https://reqres.in/api/login`, { email, password }, { headers })
      .pipe(
        tap((res: { token: string }) => {
          this._token.set(res.token);
          // Create a user object from email
          const user: User = {
            id: '1',
            email,
            name: email.split('@')[0],
          };
          this.userService.setUser(user);
          this.saveTokenToStorage(res.token);
        }),
      );
  }

  logout() {
    this._token.set(null);
    this.userService.clearUser();
    localStorage.removeItem(this.AUTH_KEY);
  }

  private loadTokenFromStorage(): string | null {
    return localStorage.getItem(this.AUTH_KEY);
  }

  private saveTokenToStorage(token: string): void {
    localStorage.setItem(this.AUTH_KEY, token);
  }
}
