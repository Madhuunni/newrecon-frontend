import { Routes } from '@angular/router';
import { InternalBooksComponent } from './internalbooks.component';
import { authGuard } from '../../core/guards/AuthGuard';
export const PagesRoutes: Routes = [
  {
    path: '',
    component: InternalBooksComponent,
    canActivate: [authGuard],
    data: {
      title: 'Internal Books',
      urls: [
        { title: 'Internaldata', url: '/internaldata' },
        { title: 'Internal Data' },
      ],
    },
  },
];
