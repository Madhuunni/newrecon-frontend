import { Component, OnInit, signal, computed } from '@angular/core';
import { NgApexchartsModule } from 'ng-apexcharts';
import { TablerIconsModule } from 'angular-tabler-icons';
import { CommonModule } from '@angular/common';
import { MaterialModule } from 'src/app/material.module';
import { FileUploadService, PaginatedFileUploadResponse, FileUploads } from '@services/fileupload.service';
import { RefreshService } from '@services/refreshnotification.service';
import { defaults } from 'src/app/config';

export interface FileData {
  id: number;
  recon_file_type: string;
  upload_file_name: string;
  uploaded_by: string;
  upload_file_status: string;
}

@Component({
  selector: 'app-file-upload-list',
  imports: [
    NgApexchartsModule,
    MaterialModule,
    TablerIconsModule,
    CommonModule,
  ],
  templateUrl: './file-upload-list.html',
  styleUrl: './file-upload-list.scss'
})
export class FileUploadList implements OnInit {

  displayedColumns: string[] = ['id', 'upload_file_name', 'recon_file_type', 'upload_file_status'];
  isLoading = signal(false);
  apiUrl = defaults.apiURL + '/file';
  dataSource = signal<FileUploads[]>([]);
  total = signal(0);
  size = signal(10);
  page = signal(1);
  totalPages = computed(() => Math.ceil(this.total() / this.size()));

  constructor(
    private fileUploadService: FileUploadService,
    private refreshService: RefreshService
  ) {
  }

  ngOnInit(): void {
    this.loadFiles();
    this.refreshService.refresh$.subscribe(() => {
      this.loadFiles();
    });
  }

  loadFiles() {
    this.isLoading.set(true);
    this.fileUploadService.getFileUploads(this.page(), this.size()).subscribe({
      next: (res: PaginatedFileUploadResponse) => {
        this.dataSource.set(res.data);
        this.total.set(res.total);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error(err)
        this.isLoading.set(false);
      }
    });
  }

  nextPage() {
    if (this.page() < this.totalPages()) {
      this.page.update(p => p + 1);
      this.loadFiles();
    }
  }

  prevPage() {
    if (this.page() > 1) {
      this.page.update(p => p - 1);
      this.loadFiles();
    }
  }

  trackByFileId(index: number, item: any): number {
    return item.id;
  }

  download(file: any): void {
    const url = `${this.apiUrl}/download/?file_id=${file.id}`;
    window.open(url, '_blank');
  }
}