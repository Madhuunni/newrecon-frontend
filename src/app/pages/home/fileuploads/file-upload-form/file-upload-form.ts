import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from 'src/app/material.module';
import { MatChipsModule } from '@angular/material/chips';
import { provideNativeDateAdapter } from '@angular/material/core';
import { FileUploadService } from '@services/fileupload.service';
import { RefreshService } from '@services/refreshnotification.service';
import { Truncatepipe } from 'src/app/pipe/truncate.pipe';
import { NotifyService } from '@services/notify.service';

@Component({
  selector: 'app-file-upload-form',
  imports: [MatChipsModule, ReactiveFormsModule, MaterialModule, CommonModule, Truncatepipe],
  templateUrl: './file-upload-form.html',
  providers: [provideNativeDateAdapter()],
  styleUrl: './file-upload-form.scss'
})
export class FileUploadForm implements OnInit {
  form!: FormGroup;
  selectedFile: File[] = [];
  fileTypeData: Array<{ typeid: string; typename: string }> = [];
  isLoading = signal(false);

  constructor(
    private fb: FormBuilder,
    private fileUploadService: FileUploadService,
    private refreshService: RefreshService,
    private notify: NotifyService
  ) {
    this.fileTypeData = [
      { typeid: 'INPUTRECON', typename: 'Input Recon' },
      { typeid: 'NETPAYREGISTRY', typename: 'Net Pay Registry' },
      { typeid: 'BMOFUNDING', typename: 'Premier Funding' },
      { typeid: 'NBFUNDING', typename: 'NB Funding' },
      { typeid: 'LOCKBOX', typename: 'Lockbox' },
      { typeid: 'STPV', typename: 'STPV' },
      { typeid: 'NETPAYREGTRY-RS', typename: 'Net Pay Registry - Reversal' },
      { typeid: 'ACH_REJECT_TRACKING', typename: 'ACH Reject Tracking' },
      { typeid: 'HANA_MASTER_BREAK_UP', typename: 'Hana Master Breakup' },
      { typeid: 'DEDUCTION_GL', typename: 'Deduction GL Validation' }
    ];
  }

  ngOnInit() {
    this.form = this.fb.group({
      fileType: ['', Validators.required],
      fileDesc: ['', Validators.required],
      file: [[], Validators.required]
    });
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    this.selectedFile = Array.from(input.files);
    this.form.get('file')?.setValue(this.selectedFile);
  }
  
  resetForm(): void {
    this.form.reset({
      fileType: '',
      fileDesc: '',
      file: null
    });

    this.selectedFile = [];
  }

  upload() {
    this.form.markAllAsTouched();

    if (this.form.invalid) {
      return;
    }

    this.isLoading.set(true);
    const formData = new FormData();

    formData.append('recon_file_type', this.form.controls['fileType'].value);
    formData.append('recon_file_desc', this.form.controls['fileDesc'].value);

    //const file: File = this.form.get('file')?.value;
    for (const file of this.selectedFile) {
      formData.append('files', file);
    }

    this.fileUploadService.uploadFileData(formData).subscribe({
      next: (res: any) => {
        this.refreshService.notifyRefresh({});
        this.resetForm();
        this.form.disable();
        this.isLoading.set(false);
        this.notify.success('File(s) Uploaded successfully');
      },
      error: (err) => {
        console.error(err);
        this.isLoading.set(false);
        this.notify.error('There is a problem in uploading the file(s). Please contact admin');
      }
    });
  }
}