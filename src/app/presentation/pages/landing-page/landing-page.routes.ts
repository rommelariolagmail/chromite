import { Routes } from '@angular/router';
import { LandingPageComponent } from '../landing-page/landing-page';
import { ROUTES_LIST } from '../../../domain/constants/route-list.constants';

/***
 * TODO: Create separate components for Contact and Testimonials pages
 */
export default [
  { path: '', component: LandingPageComponent },
  { path: ROUTES_LIST.CONTACT, component: LandingPageComponent },
  { path: ROUTES_LIST.TESTIMONIALS, component: LandingPageComponent },
] as Routes;
