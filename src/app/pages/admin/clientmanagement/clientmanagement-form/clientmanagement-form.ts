
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from 'src/app/material.module';
import { provideNativeDateAdapter } from '@angular/material/core';

@Component({
  selector: 'app-clientmanagement-form',
  imports: [ReactiveFormsModule,MaterialModule, CommonModule],
  templateUrl: './clientmanagement-form.html',
  providers: [provideNativeDateAdapter()],
  styleUrl: './clientmanagement-form.scss'
})

export class ClientManagementForm implements OnInit {
  form!: FormGroup;


  constructor(private fb: FormBuilder
    ){
  }

  ngOnInit() {
    this.form = this.fb.group({
        clientname: ['', Validators.required]
    });
  }


  upload(){ 
    
      
  }

}
