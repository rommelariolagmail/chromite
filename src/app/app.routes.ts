import { Routes } from '@angular/router';
import { AppLayout } from './presentation/layout/component/app.layout';
import { Dashboard } from './presentation/pages/dashboard/dashboard';
import { Notfound } from './presentation/pages/notfound/notfound';

export const appRoutes: Routes = [
  {
    path: '',
    component: AppLayout,
    children: [
      { path: '', component: Dashboard },
      { path: 'uikit', loadChildren: () => import('./presentation/pages/uikit/uikit.routes') },
      { path: 'pages', loadChildren: () => import('./presentation/pages/pages.routes') }
    ]
  },
  { path: 'notfound', component: Notfound },
  { path: 'auth', loadChildren: () => import('./presentation/pages/auth/auth.routes') },
  { path: '**', redirectTo: '/notfound' }
];
