import { Component, EventEmitter, inject, Output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputComponent } from '../../../../components/input/input.component';
import { ButtonComponent } from '../../../../components/button/button.component';
import { AuthService } from '../../../../services/auth';

@Component({
  selector: 'app-login-form',
  imports: [ReactiveFormsModule, InputComponent, ButtonComponent],
  templateUrl: './login-form.component.html',
})
export class LoginFormComponent {
  @Output() onLogin = new EventEmitter();

  private auth = inject(AuthService);

  form = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(8)]),
  });

  async submit() {
    if (!this.form.valid) {
      return;
    }

    const email = this.form.controls.email.value;
    const password = this.form.controls.password.value;

    if (!email?.length || !password?.length) {
      return;
    }

    await this.auth.login(email, password);
    this.onLogin.emit(true);
  }
}
