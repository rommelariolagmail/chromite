import { Component, inject } from '@angular/core';
import { FormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { RippleModule } from 'primeng/ripple';
import { AppFloatingConfigurator } from '../../layout/component/app.floatingconfigurator';
import { FormBuilder } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CONTENT_LIST } from '../../../domain/constants/content-list.constants';
import { CardModule } from 'primeng/card';
import { TabsModule } from 'primeng/tabs';
import { FloatLabelModule } from 'primeng/floatlabel';

@Component({
  selector: 'app-login-register',
  standalone: true,
  imports: [ReactiveFormsModule,
    ButtonModule,
    CheckboxModule,
    InputTextModule,
    PasswordModule,
    FormsModule,
    RouterModule,
    RippleModule,
    CardModule,
    TabsModule,
    FloatLabelModule,
    AppFloatingConfigurator],
  templateUrl: 'auth.html'
})
export class Auth {
  private fb: FormBuilder = inject(FormBuilder);
  private router: Router = inject(Router);

  content = CONTENT_LIST;
  activeForm: 'login' | 'register' = 'login';

  loginForm = this.fb.group({
    email: ['', Validators.required],
    password: ['', Validators.required],
    rememberMe: [false],
  })

  registerForm = this.fb.group({
    email: ['', Validators.required],
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    username: ['', Validators.required],
    password: ['', Validators.required],
    confirmPassword: ['', Validators.required],
  })

  login() {
    // 1. make a graphQL request to the backend
    // 2. process the response
    localStorage.setItem('token', '1q2w3e4r5t6y7u8i9o0p'); //this is for testing only.
    //need to understand if i should use localStorage or sessionStorage 
    this.router.navigate(['/']);
  }

  register() {
    //after register, do all the logic needed, email sending considered?
    //need email activation before being able to login?
    this.router.navigate(['/auth/login']);
  }

  showForm(form: 'login' | 'register') {
    this.activeForm = form;
  }
}
