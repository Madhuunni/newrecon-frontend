import { Routes } from '@angular/router';
import { BorderLayoutComponent } from './layouts/border/borderlayout.component';
import { FitLayoutComponent } from './layouts/fit/fitlayout.component';

import { LogoutComponent } from './pages/logout/logout.component';

import { authGuard } from '@core/guards/AuthGuard';

export const routes: Routes = [
  {
    path: '',
    component: BorderLayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: '',
        redirectTo: '/authentication/login',
        pathMatch: 'full',
      },
      {
        path: 'logout',
        component: LogoutComponent
      },
      {
        path: 'dashboard',
        loadChildren: () =>
          import('./pages/home/dashboard/pages.routes').then((m) => m.PagesRoutes),
      },
      {
        path: 'fileuploads',
        loadChildren: () =>
          import('./pages/home/fileuploads/pages.routes').then((m) => m.PagesRoutes),
      },
      {
        path: 'admin',
        loadChildren: () =>
          import('./pages/admin/pages.routes').then((m) => m.PagesRoutes),
      },
      /*
      {
        path: 'inputrecon',
        loadChildren: () =>
          import('./pages/inputrecon/pages.routes').then((m) => m.PagesRoutes),
      },
      {
        path: 'netpayregistry',
        loadChildren: () =>
          import('./pages/netpayregistry/pages.routes').then((m) => m.PagesRoutes),
      },
      {
        path: 'bmofund',
        loadChildren: () =>
          import('./pages/bmofunding/pages.routes').then((m) => m.PagesRoutes),
      },
      {
        path: 'nbfund',
        loadChildren: () =>
          import('./pages/nbfunding/pages.routes').then((m) => m.PagesRoutes),
      },
      {
        path: 'lockbox',
        loadChildren: () =>
          import('./pages/lockbox/pages.routes').then((m) => m.PagesRoutes),
      },
      */
      {
        path: 'processrecon',
        loadChildren: () =>
          import('./pages/processrecon/pages.routes').then((m) => m.PagesRoutes),
      },
      {
        path: 'rules',
        loadChildren: () =>
          import('./pages/rules/pages.routes').then((m) => m.PagesRoutes),
      },
      {
        path: 'rulesetup',
        loadChildren: () =>
          import('./pages/businessrules/pages.routes').then((m) => m.PagesRoutes),
      }
    ]
  },
  {
    path: '',
    component: FitLayoutComponent,
    children: [
      {
        path: 'authentication',
        loadChildren: () =>
          import('./pages/authentication/authentication.routes').then(
            (m) => m.AuthenticationRoutes
          ),
      },
    ],
  }
];