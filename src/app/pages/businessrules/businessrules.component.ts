import { Component, ViewEncapsulation, signal } from '@angular/core';
import { MaterialModule } from 'src/app/material.module';
import { ReconRuleExplorer } from 'src/app/pages/businessrules/recon-rule-explorer/recon-rule-explorer';
import { WorkflowSetupExplorer } from 'src/app/pages/businessrules/workflow-setup/workflow-setup';

@Component({
  selector: 'app-businessrule',
  imports: [
    MaterialModule,
    ReconRuleExplorer,
    WorkflowSetupExplorer
  ],
  templateUrl: './businessrules.component.html',
  encapsulation: ViewEncapsulation.None,
})
export class BusinessRuleComponent {
  newtask = signal<any>(null);

  assignTask(payload: any) {
    this.newtask.set(payload);
  }
}