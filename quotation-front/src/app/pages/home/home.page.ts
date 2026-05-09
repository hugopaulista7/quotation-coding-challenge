import { Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginFormComponent } from './components/login-form/login-form.component';
import { RegisterFormComponent } from './components/register-form/register-form.component';
import { ButtonComponent } from '../../components/button/button.component';
import { QuotationFormComponent } from './components/quotation-form/quotation-form.component';
import { QuotationListComponent } from './components/quotation-list/quotation-list.component';

@Component({
  templateUrl: './home.page.html',
  imports: [
    ReactiveFormsModule,
    LoginFormComponent,
    RegisterFormComponent,
    ButtonComponent,
    QuotationFormComponent,
    QuotationListComponent,
  ],
})
export class HomePageComponent implements OnInit {
  private auth = inject(AuthService);

  authFormTab: 'login' | 'register' | 'default' = 'default';

  get isAuthenticated() {
    return this.auth.user.id != null;
  }

  get user() {
    return this.auth.user;
  }

  ngOnInit(): void {
    this.auth.checkIfUserIsAuthenticated();
  }

  authenticate() {
    this.authFormTab = 'login';
  }

  register() {
    this.authFormTab = 'register';
  }

  onLoginComplete() {
    this.authFormTab = 'default';
  }

  onRegisterComplete() {
    this.authFormTab = 'login';
  }
}
