import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from 'src/app/material.module';
import { provideNativeDateAdapter } from '@angular/material/core';

@Component({
    selector: "app-generic-filter-form",
    standalone: true,
    imports: [ReactiveFormsModule, MaterialModule],
    templateUrl: './generic-filter-form.html',
    providers: [provideNativeDateAdapter()],
    styleUrl: './generic-filter-form.scss'
})

export class GenericEilterForm implements OnInit {
    form!: FormGroup;
    constructor(private fb: FormBuilder) {
        this.form = this.fb.group({
            fromDate: ['', Validators.required],
            toDate: ['', Validators.required]
        });
    }

    ngOnInit() {
        this.form = this.fb.group({
            fromDate: ['', Validators.required],
            toDate: ['', Validators.required]
        });
    }
    upload() { }
}