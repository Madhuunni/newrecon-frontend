import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { MaterialModule } from 'src/app/material.module';
import { KeyValueResponse } from '@services/appcfg.service';
import { UserManagementService, UserData } from '@services/usermangement.service';
import { RefreshService } from '@services/refreshnotification.service';


@Component({
  selector: 'app-edituser-dialog',
  standalone: true,
  imports: [
    MatDialogModule,
    ReactiveFormsModule,
    MaterialModule,
    CommonModule
  ],
  templateUrl: './edituser-dialog.component.html',
  styles: [`
    .dialog-content { padding: 40px }
    .font-semibold { padding-bottom: 5px }
  `]
})
export class EditUserDialogComponent implements OnInit {

  form!: FormGroup;
  statusData: KeyValueResponse[] = [
    { key: 'A', value: 'Active' },
    { key: 'I', value: 'Inactive' }
  ];

  constructor(
    private fb: FormBuilder,
    private userManagementService: UserManagementService,
    private refreshService: RefreshService,
    public dialogRef: MatDialogRef<EditUserDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: UserData   
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      username: [this.data.username], 
      email: [{value : this.data.usermail, disabled: true}],
      password: [''],   // optional
      status: [this.data.eff_status],
      admin: [this.data.admin_user === 'Y']
    });
  }

  close() {
    this.dialogRef.close();
  }

  save() {
    const payload: any = {
      id: this.data.id,
      username: this.form.get('username')?.value,
      eff_status: this.form.get('status')?.value,
      admin_user: this.form.get('admin')?.value === true ? 'Y' : 'N'
    };

    /*
    if (this.form.get('password')?.value) {
      payload.password = this.form.get('password')?.value;
    }
    */

    this.userManagementService.updateUserData(payload).subscribe({
      next: () => {
        console.log('User updated successfully');
        this.refreshService.notifyRefresh({});
        this.close();
      },
      error: err => console.error(err)
    });
  }
}
