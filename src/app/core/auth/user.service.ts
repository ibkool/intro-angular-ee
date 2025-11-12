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
  // User key

  // Signal for the user

  // Constructor - load user from storage on initialization
  constructor() {}

  // Set user

  // Clear user

  // Private methods - load user from storage and save user to storage
}
