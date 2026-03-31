import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/customers', pathMatch: 'full' },
  {
    path: 'customers',
    loadComponent: () =>
      import('./pages/customer-list/customer-list').then((component) => component.CustomerList),
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found/not-found').then((component) => component.NotFound),
  },
];
