import { Routes } from '@angular/router';
import { ProcessReconComponent } from './processrecon.component';
import { authGuard } from '@core/guards/AuthGuard';

export const PagesRoutes: Routes = [
  {
    path: '',
    component: ProcessReconComponent,
    canActivate: [authGuard]
  },
];
