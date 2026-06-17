
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from 'src/app/material.module';
import { provideNativeDateAdapter } from '@angular/material/core';
import { ClientData } from '@services/clientmangement.service';
import { MatDialog } from '@angular/material/dialog';
import { UserSearchDialogComponent } from 'src/app/pages/admin/clientmanagement/usersearch-result-list/usersearch-result-list'
@Component({
  selector: 'app-clientuser-search-form',
  imports: [ReactiveFormsModule,MaterialModule, CommonModule],
  templateUrl: './clientuser-search-form.html',
  providers: [provideNativeDateAdapter()],
  styleUrl: './clientuser-search-form.scss'
})

export class ClientUserSearchForm implements OnInit {
  clientform!: FormGroup;
  searchform!: FormGroup;
  @Input() clientData!: ClientData;   // or a proper interface

  constructor(private fb: FormBuilder,
    private dialog: MatDialog
    ){
  }

  ngOnInit() {
    this.clientform = this.fb.group({
        clientid: [this.clientData.id],
        clientname: [this.clientData.name]
    });

    this.searchform = this.fb.group({
       username: [''],
       email: ['']
    });
  }


  upload(){ 
  }

  openSearchDialog() {
    const dialogRef = this.dialog.open(UserSearchDialogComponent , {
      width: '800px',
      data: {
        title: 'User Assignment'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result?.userid !== undefined && result?.userid !== null) {
          
      }
        
    });
  }

}
