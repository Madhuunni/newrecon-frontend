import { Component, ViewEncapsulation, OnInit, Input, Signal, effect, ChangeDetectorRef, signal } from '@angular/core';
import { MaterialModule } from 'src/app/material.module';
import { CommonModule } from '@angular/common';
import { DragDropModule, CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { WorkflowService } from '@services/workflow.service';
import { NewWorkflowDialogComponent } from 'src/app/pages/businessrules/dialog/newworkflow-dialog.component';
import { KeyValueResponse } from '@services/appcfg.service';

type WorkflowStep = {
  ruleId: Number;
  ruleName: string;
  descr: string;
  enabled: boolean;
};

@Component({
  selector: 'app-workflow-setup-explorer',
  imports: [
    MaterialModule, CommonModule, DragDropModule, ReactiveFormsModule, NewWorkflowDialogComponent
  ],
  templateUrl: './workflow-setup.html',
  encapsulation: ViewEncapsulation.None,
  styleUrl: './workflow-setup.scss'
})
export class WorkflowSetupExplorer implements OnInit {
  workFlowUpdated: boolean = false;
  workFlowData: KeyValueResponse[] = [];
  form!: FormGroup;

  @Input({ required: true }) newtask!: Signal<any>;
  isLoading = signal(false);

  constructor(
    private fb: FormBuilder,
    private dialog: MatDialog,
    private cdr: ChangeDetectorRef,
    private workflowService: WorkflowService
  ) {
    effect(() => {
      const value = this.newtask?.();
      if (value) {
        this.addStep(value);
      }
    });
  }

    ngOnInit() {
    this.form = this.fb.group({
      workFlowName: ['']
    });
  }

  ngAfterViewInit() {
    this.workflowService.getWorkflowDetails().subscribe({
      next: (res: KeyValueResponse[]) => {
        this.workFlowData = res;
        this.cdr.markForCheck();
      }
    });
  }

  steps: WorkflowStep[] = [];

  drop(event: CdkDragDrop<WorkflowStep[]>) {
    console.log('drop');
    if (event.previousIndex === event.currentIndex) return;
    moveItemInArray(this.steps, event.previousIndex, event.currentIndex);
    console.log(this.steps);
    this.workFlowUpdated = true;
  }

  toggle(step: WorkflowStep) {
    step.enabled = !step.enabled;
  }

  remove(index: number) {
    this.steps.splice(index, 1);
    this.workFlowUpdated = true;
  }

  addStep(newTask: any) {
    let taskExists = false;

    if (!taskExists) {
      if (this.form.controls['workFlowName'].value === '' || this.form.controls['workFlowName'].value.length == 0) {
        console.log("Please choose a workflow before assigning a rule");
      } else {
        const next = this.steps.length + 1;
        this.steps.push({
          ruleId: newTask['id'],
          ruleName: newTask['rulename'],
          descr: newTask['descr'],
          enabled: true
        });
        this.workFlowUpdated = true;
      }
    }
  }

    get payload() {
    return this.steps.map((s, i) => ({
      order: i + 1,
      ruleName: s.ruleName,
      descr: s.descr,
      enabled: s.enabled,
    }));
  }

  onWorkFlowNameChange(workFlowId: number) {
    this.isLoading.set(true);
    this.workflowService.getWorkflowRulesDetails(workFlowId).subscribe({
      next: (jsonArray: any) => {
        this.steps = [];
        const next = this.steps.length + 1;
        for (const res of jsonArray) {
          this.steps.push({
            ruleId: res.ruleId,
            ruleName: res.ruleName,
            descr: res.descr,
            enabled: true
          });
        }
        this.cdr.detectChanges();
        this.isLoading.set(false);
      }
    });
  }

    saveWorkFlowRules() {
    this.isLoading.set(true);
    let ruleArray = []
    let workflowId = this.form.controls['workFlowName'].value;

    if (this.form.controls['workFlowName'].value) {
      for (let i = 0; i < this.steps.length; i++) {
        ruleArray.push({
          'run_seq': i,
          'ruleid': this.steps[i].ruleId,
          'workflowid': this.form.controls['workFlowName'].value
        })
      }
    }

    console.log('Saving')
    console.log(ruleArray)

    let payload = {
      'workflowId': workflowId,
      'ruleData': ruleArray
    }

    this.workflowService.saveWorkflowRules(payload).subscribe({
      next: (res: any) => {
        console.log("Workflow rules saved successfully")
        this.isLoading.set(false);
      }
    });
  }

    openDialog() {
    const dialogRef = this.dialog.open(NewWorkflowDialogComponent, {
      width: '400px'
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('Dialog result:', result);
    });
  }

  trackByStepId = (_: number, step: WorkflowStep) => step.ruleId;
}