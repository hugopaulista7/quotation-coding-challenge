import { Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-select',
  templateUrl: './select.component.html',
  imports: [ReactiveFormsModule],
})
export class SelectComponent {
  @Input({ required: true }) label = '';
  @Input({ required: true }) name = '';

  @Input({ required: true }) options: { key: string; label: string }[] = [];

  @Input({ required: true }) control!: FormControl;

  get errors() {
    const errors = this.control.errors;
    if (!errors) {
      return [];
    }

    return Object.keys(errors).map((key) => `${this.label} is invalid (${key}).`);
  }
}
