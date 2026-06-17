import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from 'src/app/material.module';
import { provideNativeDateAdapter } from '@angular/material/core';
import { ProcessReconService } from '@services/processrecon.service';
import { RefreshService } from '@services/refreshnotification.service';

@Component({
  selector: 'app-processrecon-filter-form',
  imports: [ReactiveFormsModule, MaterialModule],
  templateUrl: './processrecon-filter-form.html',
  providers: [provideNativeDateAdapter()],
  styleUrl: './processrecon-filter-form.scss'
})
export class ProcessReconForm implements OnInit {
  form!: FormGroup;
  selectedFile: File | null = null;

  constructor(
    private fb: FormBuilder,
    private processReconService: ProcessReconService,
    private refreshService: RefreshService
  ) {
    this.form = this.fb.group({
      fromDate: ['', Validators.required],
      toDate: ['', Validators.required]
    });
  }

  getFormattedDate(date: Date) {
    return date.getFullYear() + '-' +
      String(date.getMonth() + 1).padStart(2, '0') + '-' +
      String(date.getDate()).padStart(2, '0');
  }

  ngOnInit() {
    this.form = this.fb.group({
      fromDate: ['', Validators.required],
      toDate: ['', Validators.required]
    });
  }

  onFileSelected(event: Event) {
    const target = event.target as HTMLInputElement;
    const file = target.files?.[0];
    if (!file) return;

    this.form.get('file')?.setValue(file);
    this.selectedFile = file;

    console.log('Selected file:', file.name);
  }

  upload() {
  }

  delete_upload() {
    const formData = new FormData();
    formData.append('from_date', this.getFormattedDate(this.form.controls['fromDate'].value));
    formData.append('to_date', this.getFormattedDate(this.form.controls['toDate'].value));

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
}