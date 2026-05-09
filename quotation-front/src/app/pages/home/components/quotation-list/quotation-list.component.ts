import { Component, inject, OnInit } from '@angular/core';
import { QuotationResponse, QuotationService } from '../../../../services/quotation';
import { AsyncPipe } from '@angular/common';
import { map } from 'rxjs';

@Component({
  selector: 'app-quotation-list',
  templateUrl: './quotation-list.component.html',
  imports: [AsyncPipe],
})
export class QuotationListComponent {
  private quotationService = inject(QuotationService);

  quotations$ = this.quotationService.quotationSubject$;

  hasQuotations() {
    return this.quotations$.pipe(map((q) => q.length > 0));
  }
}
