import { Component, ViewEncapsulation } from '@angular/core';
import { MaterialModule } from 'src/app/material.module';
import { UserManagementForm } from 'src/app/pages/admin/usermanagement/usermanagement-form/usermanagement-form';
import { UserManagementList } from 'src/app/pages/admin/usermanagement/usermanagement-list/usermanagement-list';

@Component({
  selector: 'app-usermanagement',
  imports: [
    MaterialModule,
    UserManagementForm,
    UserManagementList
  ],
  templateUrl: './usermanagement.component.html',
  encapsulation: ViewEncapsulation.None,
})
export class UserManagementComponent { }