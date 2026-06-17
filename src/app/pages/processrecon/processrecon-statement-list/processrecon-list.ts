import { Component, OnInit, signal, computed } from '@angular/core';
import { NgApexchartsModule } from 'ng-apexcharts';
import { TablerIconsModule } from 'angular-tabler-icons';
import { CommonModule } from '@angular/common';
import { MaterialModule } from 'src/app/material.module';
import { ProcessReconService, PaginatedReconBatchDataResponse, ReconBatchData } from '@services/processrecon.service';
import { RefreshService } from '@services/refreshnotification.service';
import {defaults} from 'src/app/config';
import { MatDialog } from '@angular/material/dialog';
import { NewReportDialogComponent } from 'src/app/pages/processrecon/dialog/newreport-dialog-component';

@Component({
  selector: 'app-processrecon-list',
  imports: [
    NgApexchartsModule,
    MaterialModule,
    TablerIconsModule,
    CommonModule,
  ],
  templateUrl: './processrecon-list.html',
  styleUrl: './processrecon-list.scss'
})
export class ProcessReconList implements OnInit {

  displayedColumns: string[] = ['from_date', 'to_date', 'matched', 'unmatched', 'status', 'generated_by'];
  isLoading = signal(false);
  apiUrl = defaults.apiURL + '/report';
  dataSource = signal<ReconBatchData[]>([]);
  total = signal(0);
  size = signal(10);
  page = signal(1);
  totalPages = computed(() => Math.ceil(this.total() / this.size()));

  constructor(
    private processReconService: ProcessReconService,
    private refreshService: RefreshService,
    private dialog: MatDialog
  ) {
  }

  ngOnInit(): void {
    this.loadReconReport();
    this.refreshService.refresh$.subscribe(() => {
      this.loadReconReport();
    });
  }

  loadReconReport() {
    this.isLoading.set(true);
    this.processReconService.getReconReport(this.page(), this.size()).subscribe({
      next: (res: PaginatedReconBatchDataResponse) => {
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
      this.loadReconReport();
    }
  }

  prevPage() {
    if (this.page() > 1) {
      this.page.update(p => p - 1);
      this.loadReconReport();
    }
  }

  trackByFileId(index: number, item: any): number {
    return item.id;
  }

  download(report: any): void {
    const url = `${this.apiUrl}/download/?report_id=${report.id}`;
    console.log(url);
    window.open(url, '_blank');
  }

  openDialog() {
    const dialogRef = this.dialog.open(NewReportDialogComponent, {
      width: '400px',
      data: {
        title: 'New Report'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('Dialog result:', result);
    });
  }
}