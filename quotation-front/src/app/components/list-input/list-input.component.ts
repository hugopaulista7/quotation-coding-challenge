import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-list-input',
  templateUrl: './list-input.component.html',
  imports: [ReactiveFormsModule, FormsModule],
})
export class ListInputComponent implements OnChanges {
  @Input({ required: true }) label = '';
  @Input({ required: true }) name = '';
  @Input({ required: true }) type: InputType | string = InputType.text;
  @Input({ required: true }) control!: FormControl;

  @Input() description: string | null = null;

  @Input() showBorder = false;

  @Input() reset = false;

  currentValue = null;

  list: any[] = [];

  get errors() {
    const errors = this.control.errors;
    if (!errors) {
      return [];
    }

    return Object.keys(errors).map((key) => `${this.label} is invalid (${key}).`);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (this.reset) {
      this.list = [];
    }
  }

  add() {
    if (!this.currentValue) {
      return;
    }

    if (this.currentValue > 120 || this.currentValue < 1) {
      alert('Invalid age');
      return;
    }

    this.list.push(this.currentValue);
    this.currentValue = null;
    this.updateControl();
  }

  remove(item: any) {
    const index = this.list.findIndex((i) => i === item);
    if (index < 0) return;

    this.list.splice(index, 1);
    this.updateControl();
  }

  private updateControl() {
    if (!this.list.length) {
      this.control.setValue('');
      return;
    }
    const ages = this.list.join(',');
    this.control.setValue(ages);
  }
}

export enum InputType {
  date = 'date',
  email = 'email',
  text = 'text',
  password = 'password',
}
