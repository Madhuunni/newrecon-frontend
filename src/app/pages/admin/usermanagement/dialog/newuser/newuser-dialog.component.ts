import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { MaterialModule } from 'src/app/material.module';
import { KeyValueResponse } from '@services/appcfg.service';
import { UserManagementService } from '@services/usermangement.service';
import { RefreshService } from '@services/refreshnotification.service';

@Component({
  selector: 'app-newuser-dialog',
  standalone: true,
  imports: [
    MatDialogModule,
    ReactiveFormsModule,
    MaterialModule,
    CommonModule   
  ],
  templateUrl: './newuser-dialog.component.html',
  styles : [`
    .dialog-content {padding : 40px} 
    .font-semibold{padding-bottom: 5px}
    `]
})
export class NewUserDialogComponent implements OnInit {
  form!: FormGroup;
  statusData : KeyValueResponse[] = [];
  constructor(
    private fb: FormBuilder,   
    private userManagementService: UserManagementService,
    private refreshService: RefreshService,
    public dialogRef: MatDialogRef<NewUserDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.statusData = [ { key:'A',value:'Active'}, { key:'I',value:'Inactive'}]
  }

  ngOnInit() {
    this.form = this.fb.group({
        username: [''],
        email: [''],
        password:[''],
        status: [''],
        admin: [false],

    });
  }

  close() {
    this.dialogRef.close();
  }

  save(){

    const payload = {
    username: this.form.controls['username'].value,
    usermail: this.form.controls['email'].value,
    password : this.form.controls['password'].value,
    eff_status: this.form.controls['status'].value,
    admin_user: this.form.controls['admin']?.value === true ? 'Y' : 'N'
    };

    this.userManagementService.saveUserData(payload).subscribe({
        next: (res: any) => {
          console.log("User data saved successfully")
          this.refreshService.notifyRefresh({});
          this.close();
        },
        error: (err) => {
          console.error(err);
        }
      });
  }
}
