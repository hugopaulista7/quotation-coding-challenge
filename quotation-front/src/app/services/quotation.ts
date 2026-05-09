import { inject, Injectable } from '@angular/core';
import { ApiService } from './api';
import { StorageKey, StorageService } from './storage';
import { AuthService } from './auth';

import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class QuotationService {
  private api = inject(ApiService);
  private auth = inject(AuthService);

  quotationSubject$ = new BehaviorSubject<Array<QuotationResponse>>(this.quotations);

  private _quotations: Array<QuotationResponse> = [];

  get quotations() {
    const quotations = StorageService.get(this.quotationsKey) || [];

    this._quotations = quotations;
    return this._quotations;
  }

  set quotations(value) {
    this._quotations = value;
    StorageService.set(this.quotationsKey, this._quotations);
  }

  get quotationsKey() {
    return StorageKey.QUOTATIONS + '-' + this.auth.user.email;
  }

  quotate(data: { start_date: string; end_date: string; currency_id: string; age: string }) {
    if (!data.start_date || !data.end_date || !data.currency_id || !data.age) {
      return;
    }

    return new Promise<QuotationResponse>((resolve, reject) => {
      this.api.post<{ quotation: QuotationResponse }>('/quotation', data).subscribe(
        (res) => {
          if (!res) {
            reject(false);
            return;
          }
          this.saveQuotation(res.quotation);
          resolve(res.quotation);
        },
        (err) => reject(err),
      );
    });
  }

  private saveQuotation(quotation: QuotationResponse) {
    this.quotations = [...this.quotations, quotation];

    this.quotationSubject$.next(this._quotations);
  }
}

export interface QuotationResponse {
  total: number;
  currency_id: string;
  quotation_id: number | string;
}
