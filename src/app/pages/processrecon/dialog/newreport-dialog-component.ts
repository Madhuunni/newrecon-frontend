import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { MaterialModule } from 'src/app/material.module';
import { KeyValueResponse } from '@services/appcfg.service';

import { RefreshService } from '@services/refreshnotification.service';
import { provideNativeDateAdapter } from '@angular/material/core';
import { ProcessReconService } from '@services/processrecon.service';

@Component({
  selector: 'app-newuser-dialog',
  standalone: true,
  imports: [
    MatDialogModule,
    ReactiveFormsModule,
    MaterialModule,
    CommonModule
  ],
  providers: [provideNativeDateAdapter()],
  templateUrl: './newreport-dialog-component.html',
  styles: [`
    .dialog-content { padding: 40px; }
    .font-semibold { padding-bottom: 5px }
  `]
})
export class NewReportDialogComponent implements OnInit {
  form!: FormGroup;
  statusData: KeyValueResponse[] = [];

  constructor(
    private fb: FormBuilder,
    private processReconService: ProcessReconService,
    private refreshService: RefreshService,
    public dialogRef: MatDialogRef<NewReportDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
  }

  ngOnInit() {
    this.form = this.fb.group({
      processDate: ['']
    });
  }

  close() {
    this.dialogRef.close();
  }

  getFormattedDate(date: Date) {
    return date.getFullYear() + '-' +
      String(date.getMonth() + 1).padStart(2, '0') + '-' +
      String(date.getDate()).padStart(2, '0');
  }

  createReport() {
    let processDate = this.form.controls['processDate'].value
    console.log(processDate)
    if (processDate) {
      const year = processDate.getFullYear();
      const month = processDate.getMonth();

      let fromDate = new Date(year, month, 1, 0, 0, 0, 0);
      let toDate = new Date(year, month + 1, 0, 23, 59, 59, 999);

      const formData = new FormData();
      formData.append('from_date', this.getFormattedDate(fromDate));
      formData.append('to_date', this.getFormattedDate(toDate));

      this.processReconService.generateReport(formData).subscribe({
        next: (res: any) => {
          console.log("Report details submitted successfully")

          this.refreshService.notifyRefresh({});
        },
        error: (err) => {
          console.error(err);
        }
      });
    }
    this.dialogRef.close();
  }
}