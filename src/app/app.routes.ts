import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/courses',
    pathMatch: 'full'
  },
  {
    path: 'courses',
    loadComponent: () =>
      import('./features/courses/pages/course-list/course-list.component').then(
        m => m.CourseListComponent
      )
  },
  {
    path: 'courses/new',
    loadComponent: () =>
      import('./features/courses/pages/course-form/course-form.component').then(
        m => m.CourseFormComponent
      )
  },
  {
    path: 'courses/:id',
    loadComponent: () =>
      import('./features/courses/pages/course-details/course-details.component').then(
        m => m.CourseDetailsComponent
      )
  },
  {
    path: 'courses/:id/edit',
    loadComponent: () =>
      import('./features/courses/pages/course-form/course-form.component').then(
        m => m.CourseFormComponent
      )
  },
  {
    path: '**',
    redirectTo: '/courses'
  }
];
