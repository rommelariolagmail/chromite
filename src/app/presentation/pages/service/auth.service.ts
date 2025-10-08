import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Signal to hold the current auth token
  private readonly authToken = signal<string | null>(null);

  // Key used for localStorage
  private readonly storageKey = 'token';

  constructor() {
    // Load token from localStorage on service init
    const token = localStorage.getItem(this.storageKey);
    this.authToken.set(token);
  }

  // Set and persist the token
  setToken(token: string): void {
    this.authToken.set(token);
    localStorage.setItem(this.storageKey, token);
  }

  // Remove token from state and localStorage
  clearToken(): void {
    this.authToken.set(null);
    localStorage.removeItem(this.storageKey);
  }

  // Get the current token value
  getToken(): string | null {
    return this.authToken();
  }

  // Expose the signal for reactive usage
  tokenSignal() {
    return this.authToken;
  }
}

/*
Accessibility tip: Ensure authentication flows provide clear feedback for screen readers.
Performance tip: Avoid unnecessary reads/writes to localStorage; batch updates if possible.
Security tip: Never store sensitive data (like passwords) in localStorage. Use secure tokens only.
*/