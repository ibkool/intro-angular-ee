import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { tap } from 'rxjs';
import { UserService, User } from './user.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  // DI (Dependency Injection)
  // Constants
  // Signals
  // https://reqres.in/
  // Email: eve.holt@reqres.in
  // Password: cityslicka
  // Make a request to the API to get a token
  // Logout - Clear the token and user
  // Private methods - load token from storage and save token to storage
}
