import { Component, EventEmitter, Output } from '@angular/core';
import { OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from 'src/app/material.module';
import { provideNativeDateAdapter } from '@angular/material/core';

@Component({
  selector: 'app-rule-filter-form',
  imports: [ReactiveFormsModule, MaterialModule],
  templateUrl: './rule-filter-form.html',
  providers: [provideNativeDateAdapter()],
  styleUrl: './rule-filter-form.scss'
})
export class RuleFilterForm implements OnInit {
  form!: FormGroup;
  selectedFile: File | null = null;

  @Output() filterSubmit = new EventEmitter<any>();

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      rulename: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.form = this.fb.group({
      rulename: ['', Validators.required]
    });
  }

  submit() {
    this.filterSubmit.emit(this.form.getRawValue())
  }
}