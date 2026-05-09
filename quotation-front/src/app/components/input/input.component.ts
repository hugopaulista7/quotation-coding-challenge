import { Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-input',
  templateUrl: './input.component.html',
  imports: [ReactiveFormsModule],
})
export class InputComponent {
  @Input({ required: true }) label = '';
  @Input({ required: true }) name = '';
  @Input({ required: true }) type: InputType | string = InputType.text;
  @Input({ required: true }) control!: FormControl;

  @Input() description: string | null = null;

  @Input() showBorder = false;

  get errors() {
    const errors = this.control.errors;
    if (!errors) {
      return [];
    }

    return Object.keys(errors).map((key) => `${this.label} is invalid (${key}).`);
  }
}

export enum InputType {
  date = 'date',
  email = 'email',
  text = 'text',
  password = 'password',
}
