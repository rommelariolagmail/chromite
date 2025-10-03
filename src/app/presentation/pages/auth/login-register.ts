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
import { IMAGES_LIST } from '../../../domain/constants/img-list.constants';
import { SelectModule } from 'primeng/select';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';

interface Country {
  name: string;
  code: string;
}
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
    SelectModule,
    IconFieldModule,
    InputIconModule,
    InputGroupModule,
    InputGroupAddonModule,
  ],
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
  countriesList: Country[] = [];
  loginForm = this.fb.group({
    emailOrUserName: ['', Validators.required],
    password: ['', Validators.required],
    rememberMe: [false],
  })

  //the arrangement of the form dictates the order of the form fields in the UI
  registerForm = this.fb.group({
    companyName: [''],
    country: ['', Validators.required], //special case: dropdown
    city: [''],
    state: [''], 
    address: [''],
    zipcode: [''], //special case: numerical only
    email: ['', Validators.required],
    phone: ['', Validators.required], //special case: numerical only
    userName: ['', Validators.required],
    password: ['', Validators.required], //special case: prime ng password component
    confirmPassword: ['', Validators.required], //special case: prime ng password component
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    referralId: [''],
    termsAndCondition: [false, Validators.requiredTrue],
  })

  ngOnInit() {
    this.generateFormControlNameList();
    this.fetchCountries();

    this.registerForm.valueChanges.subscribe((value) => {
      console.log(value);
    })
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
    
    // i need to make this more dynamic, 
    // i need icons for each form control, 
    // make this an object not an array
  }

  fetchCountries() {
    // check a service if it already has the countries list
    // if not, make a request to the backend to fetch the countries list
    this.countriesList = [
      { name: 'United States', code: 'US' },
      { name: 'Canada', code: 'CA' },
      { name: 'United Kingdom', code: 'UK' },
      { name: 'Philippines', code: 'PH' },
      { name: 'Australia', code: 'AU' },
      { name: 'Germany', code: 'DE' },
      { name: 'France', code: 'FR' },
      { name: 'India', code: 'IN' },
      { name: 'Japan', code: 'JP' },
      { name: 'China', code: 'CN' },
      { name: 'Brazil', code: 'BR' },
      { name: 'South Africa', code: 'ZA' },
      { name: 'Mexico', code: 'MX' },
      { name: 'Italy', code: 'IT' },
      { name: 'Spain', code: 'ES' },
      { name: 'Netherlands', code: 'NL' },
      { name: 'Sweden', code: 'SE' },
      { name: 'Norway', code: 'NO' },
      { name: 'Denmark', code: 'DK' },
      { name: 'Finland', code: 'FI' },
      { name: 'Russia', code: 'RU' },
      { name: 'Turkey', code: 'TR' },
      { name: 'Argentina', code: 'AR' },
      { name: 'Chile', code: 'CL' },
      { name: 'Colombia', code: 'CO' },
      { name: 'Peru', code: 'PE' },
      { name: 'Venezuela', code: 'VE' },
      { name: 'New Zealand', code: 'NZ' },
      { name: 'Singapore', code: 'SG' },
      { name: 'Malaysia', code: 'MY' },
      { name: 'Thailand', code: 'TH' },
      { name: 'Vietnam', code: 'VN' },
      { name: 'Indonesia', code: 'ID' },
      { name: 'South Korea', code: 'KR' },
      { name: 'Saudi Arabia', code: 'SA' },
      { name: 'United Arab Emirates', code: 'AE' },
      { name: 'Egypt', code: 'EG' },
      { name: 'Nigeria', code: 'NG' },
      { name: 'Kenya', code: 'KE' },
      { name: 'Ghana', code: 'GH' },
    ]
  }

  resetForms() {
    this.loginForm.reset();
    this.registerForm.reset();
  }
}
