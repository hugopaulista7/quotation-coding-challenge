import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private http = inject(HttpClient);

  post<T>(url: string, data: any) {
    const apiUrl = environment.apiUrl + url;
    return this.http.post<T>(apiUrl, data);
  }
}
