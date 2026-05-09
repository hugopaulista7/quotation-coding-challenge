import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class StorageService {
  static get(key: StorageKey | string) {
    const item = localStorage.getItem(key);
    if (!item) {
      return null;
    }

    return JSON.parse(item);
  }

  static set(key: StorageKey | string, item: any) {
    const parsed = JSON.stringify(item);

    localStorage.setItem(key, parsed);
  }
}

export enum StorageKey {
  AUTH_TOKEN = 'authentication-token',
  USER_INFO = 'user-info',
  QUOTATIONS = 'quotations',
}
