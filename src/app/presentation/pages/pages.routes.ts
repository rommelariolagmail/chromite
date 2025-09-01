import { Routes } from '@angular/router';
import { WalletListComponent } from './crud/crud';
import { Empty } from './empty/empty';

export default [
  { path: 'crud', component: WalletListComponent },
    { path: 'empty', component: Empty },
    { path: '**', redirectTo: '/notfound' }
] as Routes;
