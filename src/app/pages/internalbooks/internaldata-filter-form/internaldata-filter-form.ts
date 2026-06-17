
import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from 'src/app/material.module';
import { provideNativeDateAdapter } from '@angular/material/core';
import { BankService } from '@services/bankdata.service';

@Component({
  selector: 'app-internaldata-filter-form',
  imports: [ReactiveFormsModule,MaterialModule],
  templateUrl: './internaldata-filter-form.html',
  providers: [provideNativeDateAdapter()],
  styleUrl: './internaldata-filter-form.scss'
})
export class InternalDataFilterForm implements OnInit {
  form!: FormGroup;
  selectedFile: File | null = null;

  constructor(private fb: FormBuilder,  private bankService: BankService){
    this.form = this.fb.group({
        fromDate: ['', Validators.required],
        toDate: ['', Validators.required],
        bank: ['', Validators.required],
        branch: ['', Validators.required],
        acct: ['', Validators.required]
    });
  }


  ngOnInit() {
    this.form = this.fb.group({
        fromDate: ['', Validators.required],
        toDate: ['', Validators.required],
        bank: ['', Validators.required],
        branch: ['', Validators.required],
        acct: ['', Validators.required]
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


  upload(){ 
    

        const formData = new FormData();
          
        formData.append('from_date', this.form.controls['fromDate'].value.toISOString().split('T')[0]);
        formData.append('to_date', this.form.controls['toDate'].value.toISOString().split('T')[0]);
        formData.append('bank_name', this.form.controls['bank'].value);
        formData.append('branch_name', this.form.controls['branch'].value);
        formData.append('acct', this.form.controls['acct'].value);

        console.log(formData)
      /*
      this.bankService.uploadBankData(formData).subscribe({
        next: (res: any) => {
          console.log("File uploaded successfully")
        },
        error: (err) => {
          console.error(err);
        }
      });
      */
  }

}
