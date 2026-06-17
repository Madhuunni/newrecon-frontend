import { Component, ViewEncapsulation, signal } from '@angular/core';
import { MaterialModule } from 'src/app/material.module';
import { ReconRuleList } from 'src/app/pages/rules/recon-rule-list/recon-rule-list';
import { RuleFilterForm } from 'src/app/pages/rules/rule-filter-form/rule-filter-form';

@Component({
  selector: 'app-processrecon',
  imports: [
    MaterialModule,
    ReconRuleList,
    RuleFilterForm
  ],
  templateUrl: './reconrules.component.html',
  encapsulation: ViewEncapsulation.None,
})
export class ReconRulesComponent {
  filters = signal<any>(null);

  updateFilter(payload: any) {
    this.filters.set(payload);
  }
}