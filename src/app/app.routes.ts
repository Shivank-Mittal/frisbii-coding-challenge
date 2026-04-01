import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/customers', pathMatch: 'full' },
  {
    path: 'customer/:handle',
    loadComponent: () => import('./pages/customer/customer').then((c) => c.Customer),
  },
  {
    path: 'customers',
    loadComponent: () =>
      import('./pages/customer-list/customer-list').then((component) => component.CustomerList),
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./pages/home/home').then((component) => component.Home),
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found/not-found').then((component) => component.NotFound),
  },
];
