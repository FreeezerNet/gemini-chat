import { Injectable, signal } from '@angular/core';

const STORAGE_KEY = 'gemini-chat:username';

@Injectable({ providedIn: 'root' })
export class UserService {
    private readonly _username = signal<string | null>(localStorage.getItem(STORAGE_KEY));
    readonly username = this._username.asReadonly();

    login(name: string): void {
        localStorage.setItem(STORAGE_KEY, name);
        this._username.set(name);
    }

    logout(): void {
        localStorage.removeItem(STORAGE_KEY);
        this._username.set(null);
    }
}