import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputComponent } from '../../../../components/input/input.component';
import { SelectComponent } from '../../../../components/select/select.component';
import { ButtonComponent } from '../../../../components/button/button.component';
import { QuotationResponse, QuotationService } from '../../../../services/quotation';
import dayjs from 'dayjs';
import { ListInputComponent } from '../../../../components/list-input/list-input.component';

@Component({
  selector: 'app-quotation-form',
  templateUrl: './quotation-form.component.html',
  imports: [
    ReactiveFormsModule,
    InputComponent,
    SelectComponent,
    ButtonComponent,
    ListInputComponent,
  ],
})
export class QuotationFormComponent {
  private quotationService = inject(QuotationService);

  form = new FormGroup({
    currency: new FormControl('', [Validators.required]),
    startDate: new FormControl('', [Validators.required]),
    endDate: new FormControl('', [Validators.required]),
    age: new FormControl('', [Validators.required]),
  });

  resetForm = false;

  currencyOptions = [
    {
      key: 'EUR',
      label: 'Euro',
    },
    {
      key: 'GBP',
      label: 'Great British Pounds',
    },
    {
      key: 'USD',
      label: 'United States Dollars',
    },
  ];

  errorMessages: { [key: string]: { message: string; active: boolean } } = {
    startDate: {
      message: 'Start Date format is invalid',
      active: false,
    },
    endDate: { message: 'End Date format is invalid', active: false },
    currency: { message: 'Currency format is invalid', active: false },
    ages: { message: 'Ages format is invalid', active: false },
  };

  get errorMessagesKeys() {
    return Object.keys(this.errorMessages);
  }

  async onSubmit() {
    this.resetForm = false;
    if (!this.form.valid) {
      return;
    }

    this.resetErrorMessages();

    const ages = this.form.controls.age.value;
    const currency = this.form.controls.currency.value;
    const startDate = this.form.controls.startDate.value;
    const endDate = this.form.controls.endDate.value;

    console.log(ages, currency, startDate, endDate);

    if (!ages || !currency || !startDate || !endDate) {
      return;
    }

    if (!this.isAgesValid(ages)) {
      this.enableErrorMessage('ages');
      return;
    }

    const start = dayjs(startDate);
    const end = dayjs(endDate);

    if (!start.isValid() || start.year() > 9999 || start.isAfter(end)) {
      this.enableErrorMessage('startDate');
      return;
    }
    if (!end.isValid() || end.year() > 9999 || end.isBefore(start)) {
      this.enableErrorMessage('endDate');
      return;
    }

    const validCurrencies = ['EUR', 'GBP', 'USD'];
    if (!validCurrencies.includes(currency)) {
      this.enableErrorMessage('currency');
      return;
    }

    const res = await this.quotationService.quotate({
      age: ages,
      start_date: start.format('YYYY-MM-DD'),
      end_date: end.format('YYYY-MM-DD'),
      currency_id: currency,
    });

    console.log('quotation = ', res);
    if (res) {
      this.form.reset();
      this.resetForm = true;
    }
  }

  private isAgesValid(ages: string): boolean {
    const parsed = ages.split(',').map((age) => age.trim());

    return !parsed.some(
      (age) => age === '' || isNaN(Number(age)) || Number(age) > 120 || Number(age) < 1,
    );
  }

  private resetErrorMessages() {
    Object.keys(this.errorMessages).forEach((key: string) => {
      (this.errorMessages as any)[key].active = false;
    });
  }

  private enableErrorMessage(key: 'startDate' | 'endDate' | 'ages' | 'currency') {
    (this.errorMessages as any)[key].active = true;
  }
}
