import { Component, inject } from '@angular/core';
import { AppFloatingConfigurator } from '../../layout/component/app.floatingconfigurator';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { RippleModule } from 'primeng/ripple';
import { Router } from '@angular/router';
import { CONTENT_LIST } from '../../../domain/constants/content-list.constants';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    PasswordModule,
    FormsModule,
    RouterModule,
    RippleModule,
    AppFloatingConfigurator],
  templateUrl: 'register.html'
})

export class Register {
  private fb: FormBuilder = inject(FormBuilder);
  private router: Router = inject(Router);

  content = CONTENT_LIST

  registerForm = this.fb.group({
    email: ['', Validators.required],
    username: ['', Validators.required],
    password: ['', Validators.required],
    confirmPassword: ['', Validators.required],
  })

  register() {
    //after register, do all the logic needed, email sending considered?
    //need email activation before being able to login?
    this.router.navigate(['/auth/login']);
  }
}