import { Component, OnInit } from '@angular/core';
import { LoginRegister } from '../auth/login-register';
@Component({
  selector: 'app-landing-page',
  templateUrl: './landing-page.html',
  imports: [LoginRegister],
  providers: [],
})
export class LandingPageComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }
}
