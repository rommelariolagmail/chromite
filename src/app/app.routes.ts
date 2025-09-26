import { Routes } from '@angular/router';
import { AppLayout } from './presentation/layout/component/app.layout';
import { Dashboard } from './presentation/pages/dashboard/dashboard';
import { Notfound } from './presentation/pages/notfound/notfound';
import { AuthGuard } from './presentation/pages/service/route-guards/auth.guard';
import { LoginGuard } from './presentation/pages/service/route-guards/login.guard';
import { UsersComponent } from './presentation/pages/users/users';

export const appRoutes: Routes = [
  {
    path: '',
    component: AppLayout,
    canActivate: [AuthGuard],
    children: [
      { path: '', component: Dashboard },
      { path: 'uikit', loadChildren: () => import('./presentation/pages/uikit/uikit.routes') },
      { path: 'pages', loadChildren: () => import('./presentation/pages/pages.routes') },
      { path: 'users', component: UsersComponent }
    ]
  },
  { path: 'notfound', component: Notfound },
  { path: 'auth', canActivate: [LoginGuard], loadChildren: () => import('./presentation/pages/auth/auth.routes') },
  { path: '**', redirectTo: '/notfound' }
];
