import { Component, EventEmitter , Output} from '@angular/core'; 
import { OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms'; 
import { MaterialModule } from 'src/app/material.module';
import { provideNativeDateAdapter } from '@angular/material/core';
@Component({
    selector: 'app-funding-filter-form', 
    standalone: true, 
    imports: [ReactiveFormsModule, MaterialModule], 
    templateUrl: './funding-filter-form.html',
    providers: [provideNativeDateAdapter()],
    styleUrl: './funding-filter-form.scss'
})

export class FundingFilterForm implements OnInit {
    
    form!: FormGroup;
    @Output() filterSubmit = new EventEmitter<any>();

    constructor(private fb: FormBuilder) {
        this. form = this.fb.group({
        settleNo: ['', Validators.required]
        }) 
    }
    
    ngOnInit() {
        this.form = this.fb.group({
        settleNo: ['', Validators.required]
        });
    }

    submit() {
        this.filterSubmit.emit(this.form.getRawValue())
    }
}