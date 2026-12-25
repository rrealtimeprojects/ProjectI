import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./project-i/login/login').then(m => m.Login)
    },
    {
        path: 'dashboard',
        loadComponent: () => import('./project-i/project-i').then(m => m.ProjectI)
    },
    {
        path: 'sidenav',
        redirectTo: 'dashboard',
        pathMatch: 'full'
    },
    {
        path: '**',
        redirectTo: '',
        pathMatch: 'full'
    }
];
