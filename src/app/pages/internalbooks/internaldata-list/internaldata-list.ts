import { Component, OnInit,signal, computed } from '@angular/core';
import { NgApexchartsModule } from 'ng-apexcharts';
import { TablerIconsModule } from 'angular-tabler-icons';
import { CommonModule } from '@angular/common';
import { MaterialModule } from 'src/app/material.module';
import { InternalDataService, PaginatedInternalDataResponse,InternalData } from '@services/internaldata.service';
import { RefreshService } from '@services/refreshnotification.service';


@Component({
  selector: 'app-internaldata-list',
  imports: [
    NgApexchartsModule,
    MaterialModule,
    TablerIconsModule,
    CommonModule,
  ],
  templateUrl: './internaldata-list.html',
  styleUrl: './internaldata-list.scss'
})
export class InternalDataList implements OnInit {

  displayedColumns: string[] = ['from_date', 'to_date', 'account' , 'bankname', 'branchname', 'amount'];
  isLoading = signal(false);

  dataSource = signal<InternalData[]>([]);
  total = signal(0);
  size = signal(10);
  page = signal(1);
  totalPages = computed(() => Math.ceil(this.total() / this.size()));
  constructor(private internalDataService: InternalDataService,
              private refreshService: RefreshService) {

              }

  ngOnInit(): void {
    this.loadFiles();
    this.refreshService.refresh$.subscribe(() => {
      this.loadFiles();
    });    
  }

  loadFiles() {
    this.isLoading.set(true);
    this.internalDataService.getInternalData(this.page(), this.size()).subscribe({
      next: (res: PaginatedInternalDataResponse) => {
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
  
}
