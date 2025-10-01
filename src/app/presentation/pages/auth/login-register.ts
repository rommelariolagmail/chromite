import { Component, inject, OnInit } from '@angular/core';
import { FormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { RippleModule } from 'primeng/ripple';
import { FormBuilder } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CONTENT_LIST } from '../../../domain/constants/content-list.constants';
import { CardModule } from 'primeng/card';
import { TabsModule } from 'primeng/tabs';
import { FloatLabelModule } from 'primeng/floatlabel';
import { Dialog } from 'primeng/dialog';
import { LoginQuery } from '../../../application/queries/login.query';
import { LoginUserHandler } from '../../../application/handlers/user/login-user.handler';
import { RegisterQuery } from '../../../application/queries/register.query';
import { RegisterUserHandler } from '../../../application/handlers/user/register-user.handler';
import { Message } from 'primeng/message';
import { NgOptimizedImage } from "@angular/common";
import { IMAGES_LIST } from '../../../domain/constants/img-list.constants';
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
    Message,
    Dialog, 
    NgOptimizedImage],
  providers: [LoginUserHandler, RegisterUserHandler],
  templateUrl: 'login-register.html'
})
export class LoginRegister implements OnInit {
  private fb: FormBuilder = inject(FormBuilder);
  private router: Router = inject(Router);
  private loginUserHandler = inject(LoginUserHandler);
  private registerUserHandler = inject(RegisterUserHandler);

  Validators = Validators;
  content = CONTENT_LIST;
  IMAGES_LIST = IMAGES_LIST;
  activeForm: 'login' | 'register' = 'login';
  visible: boolean = false;

  loginFormControlNameList: string[] = [];
  registerFormControlNameList: string[] = [];

  loginForm = this.fb.group({
    emailOrUserName: ['', Validators.required],
    password: ['', Validators.required],
    rememberMe: [false],
  })

  registerForm = this.fb.group({
    companyName: [''],
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    address: [''],
    city: [''],
    country: ['', Validators.required],
    state: [''],
    zipcode: [''],
    phone: ['', Validators.required],
    email: ['', Validators.required],
    userName: ['', Validators.required],
    password: ['', Validators.required],
    confirmPassword: ['', Validators.required],
    referralId: [''],
    termsAndCondition: [false, Validators.requiredTrue],
  })

  ngOnInit() {
    this.generateFormControlNameList();
  }

  login() {
    const query: LoginQuery = {
      email: this.loginForm.value.emailOrUserName || '',
      password: this.loginForm.value.password || '',
      rememberMe: this.loginForm.value.rememberMe || false
    }

    // 1. make a graphQL request to the backend
    this.loginUserHandler.loginUser(query).subscribe((result: any) => {
      // 2. process the response
      console.log(result);
      localStorage.setItem('token', '1q2w3e4r5t6y7u8i9o0p'); //this is for testing only.
      this.router.navigate(['/']);
    });
  }

  register() {
    const formValue = this.registerForm.value;
    const query: RegisterQuery = {
      companyName: formValue.companyName || undefined,
      firstName: formValue.firstName || '',
      lastName: formValue.lastName || '',
      address: formValue.address || undefined,
      city: formValue.city || undefined,
      country: formValue.country || '',
      state: formValue.state || undefined,
      zipcode: formValue.zipcode || undefined,
      phone: formValue.phone || '',
      email: formValue.email || '',
      userName: formValue.userName || '',
      password: formValue.password || '',
      confirmPassword: formValue.confirmPassword || '',
      referralId: formValue.referralId || undefined,
      termsAndCondition: formValue.termsAndCondition || false
    }

    // 1. make a graphQL request to the backend
    this.registerUserHandler.registerUser(query).subscribe((result: any) => {
      // 2. process the response
      console.log(result);
      // auto login, redirect to dashboard
      // no email activation in the current existing app
      localStorage.setItem('token', '1q2w3e4r5t6y7u8i9o0p'); //this is for testing only.
      this.router.navigate(['/']);
    });
  }

  showDialog(form: 'login' | 'register') {
    this.visible = true;
    this.activeForm = form;
  }

  /**
   * This function generates a list of form control names for both login and register forms.
   * the list is used to loop through the form controls in the template.
   */
  generateFormControlNameList() {
    this.loginFormControlNameList = Object.keys(this.loginForm.controls);
    //remove 'rememberMe' from the list
    this.loginFormControlNameList = this.loginFormControlNameList.filter(name => name !== 'rememberMe');


    this.registerFormControlNameList = Object.keys(this.registerForm.controls);
    //remove 'termsAndCondition' from the list
    this.registerFormControlNameList = this.registerFormControlNameList.filter(name => name !== 'termsAndCondition');
  }
}
