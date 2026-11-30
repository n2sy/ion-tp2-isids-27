import { Routes } from '@angular/router';
import { HomePage } from './home/home.page';

export const routes: Routes = [
    {
        path: 'home',
        //component: HomePage,
        loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
    },
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
    },
    {
        path: 'details/:courseId',
        loadComponent: () =>
            import('./details-course/details-course.page').then(
                (m) => m.DetailsCoursePage,
            ),
    },
    {
        path: 'add',
        loadComponent: () =>
            import('./add-course/add-course.page').then((m) => m.AddCoursePage),
    },
];
