import { Component, EventEmitter, inject, Output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputComponent } from '../../../../components/input/input.component';
import { ButtonComponent } from '../../../../components/button/button.component';
import { AuthService } from '../../../../services/auth';

@Component({
  selector: 'app-register-form',
  templateUrl: './register-form.component.html',
  imports: [ReactiveFormsModule, InputComponent, ButtonComponent],
})
export class RegisterFormComponent {
  @Output() onRegister = new EventEmitter();

  private auth = inject(AuthService);

  form = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    name: new FormControl('', [Validators.required, Validators.minLength(4)]),
    password: new FormControl('', [Validators.required, Validators.minLength(8)]),
    confirmPassword: new FormControl('', [Validators.required, Validators.minLength(8)]),
  });

  confirmPasswordError = false;

  async submit() {
    if (!this.form.valid) {
      return;
    }

    this.confirmPasswordError = false;

    const email = this.form.controls.email.value;
    const password = this.form.controls.password.value;
    const name = this.form.controls.name.value;
    const confirmPassword = this.form.controls.confirmPassword.value;

    if (confirmPassword !== password) {
      this.confirmPasswordError = true;
      return;
    }

    if (!email?.length || !password?.length || !name?.length) {
      return;
    }

    await this.auth.register(email, password, name);
    this.onRegister.emit(true);
  }
}
