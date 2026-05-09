import { inject, Injectable } from '@angular/core';
import { ApiService } from './api';
import { StorageKey, StorageService } from './storage';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  credentials = {
    email: 'test@test.com',
    name: 'Test Quotation',
    password: '12345678',
  };

  user: User = {
    email: '',
    name: '',
    id: null,
  };

  private api = inject(ApiService);

  login(email: string, password: string) {
    if (!email || !password) {
      return;
    }

    return new Promise((resolve, reject) => {
      this.api
        .post<LoginResponse>('/login', {
          email,
          password,
        })
        .subscribe((res) => {
          if (!res) {
            alert('User not registered! Must be registered');
            reject('user not registered');
            return;
          }
          this.user = res.user;
          this.saveUserCredentials(res.authToken, res.user);
          alert('User authenticated successfully');
          resolve(true);
        });
    });
  }

  register(email: string, password: string, name: string) {
    if (!email || !password || !name) {
      return;
    }

    return new Promise((resolve, reject) => {
      this.api
        .post('/register', {
          email,
          name,
          password,
        })
        .subscribe(
          (res) => {
            alert('User registered successfuly!');
            resolve(true);
          },
          (err: any) => {
            alert(err.error.message);
            reject(err);
          },
        );
    });
  }

  checkIfUserIsAuthenticated() {
    const token = StorageService.get(StorageKey.AUTH_TOKEN);
    if (!token) {
      return false;
    }

    const user = StorageService.get(StorageKey.USER_INFO);
    this.user = user;
    return true;
  }

  private saveUserCredentials(token: string, user: User) {
    StorageService.set(StorageKey.AUTH_TOKEN, token);
    StorageService.set(StorageKey.USER_INFO, user);
  }
}

export interface LoginResponse {
  authToken: string;
  user: User;
}

export interface User {
  email: string;
  name: string;
  id: number | null;
}
