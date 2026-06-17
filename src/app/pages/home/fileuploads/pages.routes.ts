import { Routes } from '@angular/router';
import { FileUploadsComponent } from './fileuploads.component';
import { authGuard } from '@core/guards/AuthGuard';
export const PagesRoutes: Routes = [
  {
    path: '',
    component: FileUploadsComponent,
    canActivate: [authGuard],
    data: {
      title: 'Starter Page',
      urls: [
        { title: 'File Upload', url: '/fileuploads' },
        { title: 'Starter Page' },
      ],
    },
  },
];
