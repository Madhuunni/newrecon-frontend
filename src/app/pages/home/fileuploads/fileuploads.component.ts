import { Component, ViewEncapsulation } from '@angular/core';
import { MaterialModule } from '../../../material.module';
import { FileUploadForm } from 'src/app/pages/home/fileuploads/file-upload-form/file-upload-form';
import { FileUploadList } from 'src/app/pages/home/fileuploads/file-upload-list/file-upload-list';

@Component({
  selector: 'app-fileuploads',
  imports: [
    MaterialModule,
    FileUploadForm,
    FileUploadList
  ],
  templateUrl: './fileuploads.component.html',
  encapsulation: ViewEncapsulation.None,
})
export class FileUploadsComponent { }