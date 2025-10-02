import { inject, Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { ROUTES_LIST } from '../../../../domain/constants/route-list.constants';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  private router = inject(Router);

  canActivate(): boolean {
    if (!localStorage.getItem('token')) {
      this.router.navigate([ROUTES_LIST.LANDING_PAGE]);
      return false;
    }
    return true;
  }
}
