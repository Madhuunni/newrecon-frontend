import { Component, OnInit, signal, computed, Input, Signal, effect } from '@angular/core';
import { NgApexchartsModule } from 'ng-apexcharts';
import { TablerIconsModule } from 'angular-tabler-icons';
import { CommonModule } from '@angular/common';
import { MaterialModule } from 'src/app/material.module';
import { ReconRuleScriptService, ReconRuleScriptData, PaginatedReconRuleScriptDataResponse } from '@services/reconrulescript.service';
import { RefreshService } from '@services/refreshnotification.service';
import { NewRuleDialogComponent } from 'src/app/pages/rules/dialog/newrule/newrule-dialog-component';
import { EditRuleDialogComponent } from 'src/app/pages/rules/dialog/editrule/editrule-dialog-component';
import { MatDialog } from '@angular/material/dialog';
import { StatusPipe } from 'src/app/pipe/status.pipe';
import { ScriptTypePipe } from 'src/app/pipe/scripttype.pipe';

@Component({
  selector: 'app-recon-rule-list',
  imports: [
    NgApexchartsModule,
    MaterialModule,
    TablerIconsModule,
    CommonModule,
    StatusPipe,
    ScriptTypePipe
  ],
  templateUrl: './recon-rule-list.html',
  styleUrl: './recon-rule-list.scss'
})
export class ReconRuleList implements OnInit {

  displayedColumns: string[] = ['rulename', 'script_type', 'status', 'edit_script'];
  isLoading = signal(false);

  @Input({ required: true }) filters!: Signal<any>;

  dataSource = signal<ReconRuleScriptData[]>([]);
  total = signal(0);
  size = signal(10);
  page = signal(1);
  totalPages = computed(() => Math.ceil(this.total() / this.size()));

  constructor(
    private reconRuleScriptService: ReconRuleScriptService,
    private refreshService: RefreshService,
    private dialog: MatDialog
  ) {
    effect(() => {
      const value = this.filters?.();
      if (value) {
        this.loadFiles(value);
      }
    });
  }

  ngOnInit(): void {
    this.loadFiles({});
    this.refreshService.refresh$.subscribe(() => {
      this.loadFiles({});
    });
  }

  loadFiles(param: any) {
    const filterJSON: Record<string, any> = {};
    filterJSON['page'] = this.page();
    filterJSON['size'] = this.size();

    for (const key of Object.keys(param)) {
      filterJSON[String(key)] = param[key];
    }

    this.isLoading.set(true);
    this.reconRuleScriptService.getReconRuleScriptData(filterJSON).subscribe({
      next: (res: PaginatedReconRuleScriptDataResponse) => {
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
      this.loadFiles({});
    }
  }

  prevPage() {
    if (this.page() > 1) {
      this.page.update(p => p - 1);
      this.loadFiles({});
    }
  }

  trackByFileId(index: number, item: any): number {
    return item.id;
  }

  openDialog() {
    const dialogRef = this.dialog.open(NewRuleDialogComponent, {
      width: '600px',
      data: {
        title: 'New Rule'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('Dialog result:', result);
    });
  }

  openEditDialog(reconRuleScriptData: ReconRuleScriptData) {
    const dialogRef = this.dialog.open(EditRuleDialogComponent, {
      width: '600px',
      data: reconRuleScriptData
    });

    dialogRef.afterClosed().subscribe(() => {
      console.log('Edit dialog closed');
    });
  }
}