import { Routes } from '@angular/router';
import { Access } from './access';
import { Auth } from './auth';
import { Error } from './error';

export default [
  { path: '', component: Auth },
  { path: 'access', component: Access },
  { path: 'error', component: Error },
] as Routes;
