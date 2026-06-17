import { Component, OnInit, signal, computed, Input, Signal, effect } from '@angular/core';
import { NgApexchartsModule } from 'ng-apexcharts';
import { TablerIconsModule } from 'angular-tabler-icons';
import { CommonModule } from '@angular/common';
import { MaterialModule } from 'src/app/material.module';
import { GenericData, GenericDataService, PaginatedGenericDataResponse } from '@services/genericdata.service';
import { RefreshService } from '@services/refreshnotification.service';

@Component({
    selector: 'app-generic-statement-list',
    standalone: true,
    imports: [NgApexchartsModule, MaterialModule, TablerIconsModule, CommonModule],
    templateUrl: './generic-statement-list.html',
    styleUrl: './generic-statement-list.scss'
})

export class GenericStatementList implements OnInit {

    @Input({ required: true }) filters!: Signal<any>;
    @Input({ required: true }) fileType!: string;
    @Input({ required: true }) pageTitle!: string;
    displayedColumns = signal<string[]>([]);

    isLoading = signal(false);
    dataSource = signal<GenericData[]>([]);

    total = signal(0);
    size = signal(10);
    page = signal(1);
    totalPages = computed(() => Math.ceil(this.total() / this.size()));

    constructor(private genericService: GenericDataService,
        private refreshservice: RefreshService) {

        effect(() => {
            const value = this.filters?.();
            if (value) {
                this.loadFiles(value);
            }
        });
    }


    ngOnInit(): void {
        this.loadFiles({});
        this.refreshservice.refresh$.subscribe(() => this.loadFiles({}));
    }

    loadFiles(param: any) {
        const filterJSON: Record<string, any> = {};
        filterJSON['fileType'] = this.fileType;
        filterJSON['page'] = this.page();
        filterJSON['size'] = this.size();

        for (const key of Object.keys(param)) {
            filterJSON[String(key)] = param[key];
        }
        this.isLoading.set(true);

        this.genericService.getGenericData(filterJSON).subscribe({
            next: (res: PaginatedGenericDataResponse) => {
                this.dataSource.set(res.data);
                this.total.set(res.total);

                if (res.data.length > 0) {
                    const keys = Object.keys(res.data[0]['json_data'])
                        .filter(k => k !== 'id');
                    this.displayedColumns.set(keys);
                }
                this.isLoading.set(false);
            },

            error: (err: any) => {
                console.error(err);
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
    trackByRow(index: number, row: any): any {
        return row.id ?? index;
    }

    formatHeader(key: string): string {
        return key.replace(/_/g, ' ')
            .replace(/\b\w/g, l => l.toUpperCase());
    }
}