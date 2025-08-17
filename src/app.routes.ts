import { Routes } from '@angular/router';
import { AppLayout } from './app/presentation/layout/component/app.layout';
import { Dashboard } from './app/presentation/pages/dashboard/dashboard';
import { Notfound } from './app/presentation/pages/notfound/notfound';

export const appRoutes: Routes = [
  {
    path: '',
    component: AppLayout,
    children: [
      { path: '', component: Dashboard },
      { path: 'uikit', loadChildren: () => import('./app/presentation/pages/uikit/uikit.routes') },
      { path: 'pages', loadChildren: () => import('./app/presentation/pages/pages.routes') }
    ]
  },
  { path: 'notfound', component: Notfound },
  { path: 'auth', loadChildren: () => import('./app/presentation/pages/auth/auth.routes') },
  { path: '**', redirectTo: '/notfound' }
];
