import { Routes } from '@angular/router';
import { ReconRulesComponent } from './reconrules.component';
import { authGuard } from '@core/guards/AuthGuard';

export const PagesRoutes: Routes = [
  {
    path: 'rulesbreakup',
    component: ReconRulesComponent,
    canActivate: [authGuard],
  },
  {
    path: 'rulesetup',
    component: ReconRulesComponent,
    canActivate: [authGuard],
  }
];