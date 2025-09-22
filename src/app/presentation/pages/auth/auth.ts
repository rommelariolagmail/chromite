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
    Dialog],
  templateUrl: 'auth.html'
})
export class Auth implements OnInit {
  private fb: FormBuilder = inject(FormBuilder);
  private router: Router = inject(Router);
  Validators = Validators;
  content = CONTENT_LIST;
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
    // 1. make a graphQL request to the backend
    // 2. process the response
    localStorage.setItem('token', '1q2w3e4r5t6y7u8i9o0p'); //this is for testing only.
    //need to understand if i should use localStorage or sessionStorage 
    this.router.navigate(['/']);
  }

  register() {
    //after register, do all the logic needed, email sending considered?
    //need email activation before being able to login?
    this.activeForm = 'login';
    this.router.navigate(['/auth']);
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
