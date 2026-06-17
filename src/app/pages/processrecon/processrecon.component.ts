import { Component, ViewEncapsulation } from '@angular/core';
import { MaterialModule } from 'src/app/material.module';
import { ProcessReconForm } from 'src/app/pages/processrecon/processrecon-filter-form/processrecon-filter-form';
import { ProcessReconList } from 'src/app/pages/processrecon/processrecon-statement-list/processrecon-list';
@Component({
  selector: 'app-processrecon',
  imports: [
    MaterialModule,
    ProcessReconForm,
    ProcessReconList
  ],
  templateUrl: './processrecon.component.html',
  encapsulation: ViewEncapsulation.None,
})
export class ProcessReconComponent { }