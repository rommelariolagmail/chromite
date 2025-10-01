import { Routes } from '@angular/router';
import { Access } from './access';
import { Error } from './error';
import { LandingPageComponent } from '../landing-page/landing-page';

export default [
  { path: '', component: LandingPageComponent },
  { path: 'access', component: Access },
  { path: 'error', component: Error },
] as Routes;
