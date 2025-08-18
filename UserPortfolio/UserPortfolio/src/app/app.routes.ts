import { Routes } from '@angular/router';
import { Admin } from './admin/admin';
import { Home } from './home/home';
import { Login } from './login/login';
import { User } from './user/user';
import {SignupComponent} from './sign-up/sign-up';
import { authGuard } from './auth-guard';
import { Preview } from './preview/preview'; 

// export const routes: Routes = [
//   { path: 'home',canActivate:[authGuard], component: Home }, 
//   { path: '', component: Login }, 
//     {
//         path: 'admin',
//         canActivate:[authGuard],
//         component: Admin,
//       },
//       { path: 'user',
//         canActivate:[authGuard],
//        component: User }
// ];

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./login/login').then(m => m.Login)
  },
  { path: 'home',canActivate:[authGuard], component: Home }, 
  { path: 'sign-up', component: SignupComponent }, 
  {
    path: 'admin',
    canActivate: [authGuard],
    loadComponent: () => import('./admin/admin').then(m => m.Admin)
  },
  {
    path: 'user',
    canActivate: [authGuard],
    loadComponent: () => import('./user/user').then(m => m.User)
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full' // Ensures '' only matches full empty path
  },
  {
    path: '**',
    redirectTo: 'login' // Wildcard catch-all route
  },
  {
  path: 'preview/:id',
  component: Preview
}
];