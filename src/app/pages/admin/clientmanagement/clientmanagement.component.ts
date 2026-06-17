import { Component, ViewEncapsulation } from '@angular/core';
import { MaterialModule } from 'src/app/material.module';
import { ClientManagementForm } from 'src/app/pages/admin/clientmanagement/clientmanagement-form/clientmanagement-form';
import { ClientManagementList } from 'src/app/pages/admin/clientmanagement/clientmanagement-list/clientmanagement-list';
import { RefreshService } from '@services/refreshnotification.service';
import { ClientUserSearchForm } from 'src/app/pages/admin/clientmanagement/clientuser-search-form/clientuser-search-form';
import { ClientUserInfoForm } from 'src/app/pages/admin/clientmanagement/clientuser-info-form/clientuser-info-form';
import { ClientUserList  } from 'src/app/pages/admin/clientmanagement/clientuserassignment-list/clientuser-list';
@Component({
  selector: 'app-clientmanagement',
  imports: [
    MaterialModule,
    ClientManagementForm,
    ClientManagementList,
    ClientUserSearchForm,
    ClientUserInfoForm,
    ClientUserList
  ],
  templateUrl: './clientmanagement.component.html',
  encapsulation: ViewEncapsulation.None,
})
export class ClientManagementComponent {

  currentView? : any = {payload: {page:'CLIENT_MANAGEMENT'}};
  
  constructor(private refreshService: RefreshService) {
  }
  ngOnInit(): void {
    this.refreshService.refresh$.subscribe(context => {
      console.log('refreshService',context)
      this.currentView = context
    });    
  }

 }