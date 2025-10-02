import { Component, OnInit } from '@angular/core';
import { LoginRegister } from '../auth/login-register';
import { NgOptimizedImage } from "@angular/common";
import { IMAGES_LIST } from '../../../domain/constants/img-list.constants';
import { ImageModule } from 'primeng/image';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
@Component({
  selector: 'app-landing-page',
  templateUrl: './landing-page.html',
  imports: [LoginRegister, NgOptimizedImage, ImageModule, RouterModule, ButtonModule],
  styleUrls: ['./landing-page.scss'],
  providers: [],
})
export class LandingPageComponent implements OnInit {

  heroBannerContent: string[] = [];

  IMAGES_LIST = IMAGES_LIST;
  constructor() { }

  ngOnInit(): void {
    this.fetchData();
  }

  fetchData() {
    //make an api request, because this labels are dynami, for now just fake it
    let fakeResponse = {
      heroBannerContent: [
        '✓ Top Performing Brand',
        '✓ Get up to 500€ CPA',
        '✓ Lifetime Revenue Share',
        '✓ Hybrids customized deals',
        '✓ No Negative Carryover',
      ]
    }


    this.heroBannerContent = fakeResponse.heroBannerContent;
  }
}
