import { Component, OnInit } from '@angular/core';
import { LoginRegister } from '../auth/login-register';
import { NgOptimizedImage } from "@angular/common";
import { IMAGES_LIST } from '../../../domain/constants/img-list.constants';
import { ImageModule } from 'primeng/image';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';

interface cardDiKoAlamName {
  imagePath: string;
  title: string;
  content: string;
}
@Component({
  selector: 'app-landing-page',
  templateUrl: './landing-page.html',
  imports: [LoginRegister, NgOptimizedImage, ImageModule, RouterModule, ButtonModule, CardModule],
  styleUrls: ['./landing-page.scss'],
  providers: [],
})
export class LandingPageComponent implements OnInit {

  heroBannerContent: string[] = [];
  cardList: cardDiKoAlamName[] = [];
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


    this.heroBannerContent = fakeResponse.heroBannerContent;
    this.cardList = fakeResponse.cardList;
  }
}
