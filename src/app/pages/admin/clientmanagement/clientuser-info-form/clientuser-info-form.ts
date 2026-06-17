
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from 'src/app/material.module';
import { provideNativeDateAdapter } from '@angular/material/core';
import { ClientData } from '@services/clientmangement.service';
@Component({
  selector: 'app-clientinfo-form',
  imports: [ReactiveFormsModule,MaterialModule, CommonModule],
  templateUrl: './clientuser-info-form.html',
  providers: [provideNativeDateAdapter()],
  styleUrl: './clientuser-info-form.scss'
})

export class ClientUserInfoForm implements OnInit {
  form!: FormGroup;
  
  @Input() clientData!: ClientData; 
  constructor(private fb: FormBuilder
    ){
  }

  ngOnInit() {
    this.form = this.fb.group({
        clientid: [this.clientData.id],
        clientname: [this.clientData.name]
    });
  }


  upload(){ 
  }

}
