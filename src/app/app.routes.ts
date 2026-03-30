import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/principal/principal').then(m => m.Principal)
  },
  {
    path: 'principal-edit',
    loadComponent: () => import('./components/principal-edit/principal-edit').then(m => m.PrincipalEdit)
  }
];
