import { Component, ViewEncapsulation, signal } from '@angular/core'; 
import { MaterialModule } from 'src/app/material.module';
import { FundingFilterForm} from 'src/app/components/funding-filter-form/funding-filter-form';
import { GenericStatementList } from 'src/app/components/generic-statement-list/generic-statement-list';

@Component ({
selector: 'app-premierfunding',
standalone: true, 
imports: [
    MaterialModule, 
    FundingFilterForm,
    GenericStatementList
], 
templateUrl: './premierfunding.component.html',
encapsulation: ViewEncapsulation.None,
})

export class PremierFundingComponent {
    filters = signal<any>(null);
    updateFilter(payload: any){
         this.filters.set (payload);
    }
}

