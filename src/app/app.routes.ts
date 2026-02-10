import { Routes } from '@angular/router';
import { LayoutPage } from './landing/layout/layout-page/layout-page';
import { HomeComponent } from './landing/pages/home-component/home-component';

export const routes: Routes = [
      {
    path: '',
    component: LayoutPage, // Aquí cargamos todos los fragmentos de arriba
    children: [
      { path: '', component: HomeComponent }
    ]
  },
  { path: '**', redirectTo: '' }
];
