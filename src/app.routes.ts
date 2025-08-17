import { Routes } from '@angular/router';
import { AppLayout } from './app/presentation/layout/component/app.layout';
import { Dashboard } from './app/presentation/pages/dashboard/dashboard';
import { Documentation } from './app/presentation/pages/documentation/documentation';
import { Landing } from './app/presentation/pages/landing/landing';
import { Notfound } from './app/presentation/pages/notfound/notfound';

export const appRoutes: Routes = [
  {
    path: '',
    component: AppLayout,
    children: [
      { path: '', component: Dashboard },
      { path: 'uikit', loadChildren: () => import('./app/presentation/pages/uikit/uikit.routes') },
      { path: 'documentation', component: Documentation },
      { path: 'pages', loadChildren: () => import('./app/presentation/pages/pages.routes') }
    ]
  },
  { path: 'landing', component: Landing },
  { path: 'notfound', component: Notfound },
  { path: 'auth', loadChildren: () => import('./app/presentation/pages/auth/auth.routes') },
  { path: '**', redirectTo: '/notfound' }
];
