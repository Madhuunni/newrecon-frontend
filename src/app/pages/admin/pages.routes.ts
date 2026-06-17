import { Routes } from '@angular/router';
import { UserManagementComponent } from './usermanagement/usermanagement.component';
import { authGuard } from '@core/guards/AuthGuard';
import { ClientManagementComponent } from './clientmanagement/clientmanagement.component';

export const PagesRoutes: Routes = [
  {
    path: 'usermgmt',
    component: UserManagementComponent,
    canActivate: [authGuard],
  },
  {
    path: 'clientmgmt',
    component: ClientManagementComponent,
    canActivate: [authGuard],
  }
];
