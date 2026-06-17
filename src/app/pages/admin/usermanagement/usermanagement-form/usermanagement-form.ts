
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from 'src/app/material.module';
import { provideNativeDateAdapter } from '@angular/material/core';

@Component({
  selector: 'app-usermanagement-form',
  imports: [ReactiveFormsModule,MaterialModule, CommonModule],
  templateUrl: './usermanagement-form.html',
  providers: [provideNativeDateAdapter()],
  styleUrl: './usermanagement-form.scss'
})

export class UserManagementForm implements OnInit {
  form!: FormGroup;


  constructor(private fb: FormBuilder
    ){
  }

  ngOnInit() {
    this.form = this.fb.group({
        username: ['', Validators.required],
        email: ['', Validators.required]
    });
  }


  upload(){ 
    
      
  }

}
