import { Component, Inject, OnInit } from '@angular/core'; 
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { MaterialModule } from 'src/app/material.module';
import { KeyValueResponse } from '@services/appcfg.service';
import { RefreshService } from '@services/refreshnotification.service'; 
import { provideNativeDateAdapter } from '@angular/material/core'; 
import { WorkflowService } from '@services/workflow.service';

@Component({
selector: 'app-newvockflow-dialog',
standalone: true, 
imports: [
MatDialogModule,
    ReactiveFormsModule, 
    MaterialModule, 
    CommonModule
],
providers: [provideNativeDateAdapter()],
templateUrl: './newworkflow-dialog.component.html',
styles :[`
    .dialog-content {padding : 40px} 
    .font-semibold {padding-bottom: 5px}    
    `]
})

export class NewWorkflowDialogComponent implements OnInit {
    form!: FormGroup;
    statusData : KeyValueResponse[] = [];
    constructor (private fb: FormBuilder, 
        private workflowService: WorkflowService, 
        private refreshService: RefreshService, 
        public dialogRef: MatDialogRef<NewWorkflowDialogComponent>,
        @Inject(MAT_DIALOG_DATA) public data: any){

        }

        ngOnInit() {
        this.form = this.fb.group({
            workflowname: ['']
            });
        }

    close () {
        this.dialogRef.close ();
    }

    createworkflow(){
        let workflowname = this.form.controls['workflowname'].value
        const formData = new FormData();
        formData.append('workflowname',workflowname);

        this.workflowService.saveWorkflow(formData).subscribe({
            next: (res: any) => {
                console. log("Report details submitted successfully")
                this.refreshService.notifyRefresh({});
            },
            error: (err:any) => {
            console.log(err);
             }
        });

        this.dialogRef.close();
    }
}