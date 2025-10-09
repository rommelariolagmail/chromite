import { Component, OnInit, ViewChild } from '@angular/core';
import { LoginRegister } from '../auth/login-register';
import { NgOptimizedImage } from "@angular/common";
import { IMAGES_LIST } from '../../../domain/constants/img-list.constants';
import { ImageModule } from 'primeng/image';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { NgTemplateOutlet } from '@angular/common';
import { CommonModule } from '@angular/common';

interface informationCard {
  imagePath: string;
  title: string;
  content: string;
}
@Component({
  selector: 'app-landing-page',
  templateUrl: './landing-page.html',
  imports: [LoginRegister, NgOptimizedImage, ImageModule, RouterModule, ButtonModule, CardModule, NgTemplateOutlet, CommonModule],
  styleUrls: ['./landing-page.scss'],
  providers: [],
})
export class LandingPageComponent implements OnInit {

  @ViewChild(LoginRegister) loginRegisterComponent!: LoginRegister;
  heroBannerContent: string[] = [];
  heroBannerGreeting: string = "";
  cardList: informationCard[] = [];
  IMAGES_LIST = IMAGES_LIST;
  contentTitle = 'Affiliate Program';
  items = [
    {
      label: 'Affiliate Program',
      icon: 'pi pi-user', 
      command: () => {
        this.contentTitle = 'Affiliate Program';
      }
    },
    {
      label: 'Links And Creative',
      icon: 'pi pi-cog',
      command: () => {
        this.contentTitle = 'Links And Creative';
      }
    },
    {
      label: 'Earnings',
      icon: 'pi pi-cog', 
      command: () => {
        this.contentTitle = 'Earnings';
      }
    },
    {
      label: 'Commissions',
      icon: 'pi pi-gift',
      command: () => {
        this.contentTitle = 'Commissions';
      }
    },
    {
      label: 'Terms & Conditions',
      icon: 'pi pi-file',
      command: () => {
        this.contentTitle = 'Terms & Conditions';
      }
    }
  ];
  constructor() { }

  ngOnInit(): void {
    this.fetchData();
    //TODO: stop with the dashboard for now and focus on the login and registration API Integration
  }

  fetchData() {
    //make an api request because this labels are dynamic, for now just fake it
    let fakeResponse = {
      heroBannerGreeting: 'Welcome To <Brand> Affiliates!',
      heroBannerContent: [
        '✓ Top Performing Brand',
        '✓ Get up to 500€ CPA',
        '✓ Lifetime Revenue Share',
        '✓ Hybrids customized deals',
        '✓ No Negative Carryover',
      ],
      cardList: [
        {
          imagePath: 'path/to/image1.jpg',
          title: 'Card Title 1',
          content: 'Card Content 1',
        },
        {
          imagePath: 'path/to/image2.jpg',
          title: 'Card Title 2',
          content: 'Card Content 2',
        },
        {
          imagePath: 'path/to/image3.jpg',
          title: 'Card Title 3',
          content: 'Card Content 3',
        },
        {
          imagePath: 'path/to/image4.jpg',
          title: 'Card Title 4',
          content: 'Card Content 4',
        },
      ]
    }

    this.heroBannerGreeting = fakeResponse.heroBannerGreeting;
    this.heroBannerContent = fakeResponse.heroBannerContent;
    this.cardList = fakeResponse.cardList;
  }

  openLoginModal() {
    this.loginRegisterComponent.showDialog('login');
  }
}
