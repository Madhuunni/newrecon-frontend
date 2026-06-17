import { Component, ViewEncapsulation } from '@angular/core';
import { MaterialModule } from '../../material.module';
import { InternalDataFilterForm } from 'src/app/pages/internalbooks/internaldata-filter-form/internaldata-filter-form';
import { InternalDataList } from 'src/app/pages/internalbooks/internaldata-list/internaldata-list';

@Component({
  selector: 'app-internalbooks',
  imports: [
    MaterialModule,
    InternalDataFilterForm,
    InternalDataList
  ],
  templateUrl: './internalbooks.component.html',
  encapsulation: ViewEncapsulation.None,
})
export class InternalBooksComponent { }