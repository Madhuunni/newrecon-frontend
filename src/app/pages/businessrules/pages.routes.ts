import { Routes } from '@angular/router';
import { BusinessRuleComponent } from './businessrules.component';
import { authGuard } from '@core/guards/AuthGuard';

export const PagesRoutes: Routes = [
  {
    path: '',
    component: BusinessRuleComponent,
    canActivate: [authGuard]
  },
];