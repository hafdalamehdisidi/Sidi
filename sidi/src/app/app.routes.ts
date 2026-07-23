import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () =>
            import('./pages/home/home').then((m) => m.Home),
        title: 'Inicio | Sidi',
    },
    {
        path: 'sobre-mi',
        loadComponent: () =>
            import('./pages/about/about').then((m) => m.About),
        title: 'Sobre mí | Sidi',
    },
    {
        path: 'skills',
        loadComponent: () =>
            import('./pages/skills/skills').then((m) => m.Skills),
        title: 'Skills | Sidi',
    },
    {
        path: 'proyectos',
        loadComponent: () =>
            import('./pages/projects/projects').then((m) => m.Projects),
        title: 'Proyectos | Sidi',
    },
    {
        path: 'blog',
        loadComponent: () =>
            import('./pages/blog/blog').then((m) => m.Blog),
        title: 'Blog | Sidi',
    },
    {
        path: 'contacto',
        loadComponent: () =>
            import('./pages/contact/contact').then((m) => m.Contact),
        title: 'Contacto | Sidi',
    },
    {
        path: '**',
        redirectTo: '',
    },
];
