import { Routes } from '@angular/router';
import { PremierFundingComponent } from './premierfunding.component';
import { authGuard } from '@core/guards/AuthGuard' ;
export const PagesRoutes: Routes = [
    {
    path: '', 
    component : PremierFundingComponent, 
    canActivate: [authGuard]

    }
];