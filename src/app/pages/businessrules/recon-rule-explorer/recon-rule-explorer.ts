import { Component, OnInit, signal, computed } from '@angular/core'; 
import { EventEmitter , Output} from '@angular/core'; 
import { NgApexchartsModule } from 'ng-apexcharts';
import { TablerIconsModule } from 'angular-tabler-icons'; 
import { CommonModule } from '@angular/common';
import { MaterialModule } from 'src/app/material.module';
import { ReconRuleScriptService, ReconRuleScriptData, PaginatedReconRuleScriptDataResponse } from '@services/reconrulescript.service' ;
import { RefreshService } from '@services/refreshnotification.service'; 
import { MatDialog } from '@angular/material/dialog'; 
import { StatusPipe } from 'src/app/pipe/status.pipe';
import { ScriptTypePipe } from 'src/app/pipe/scripttype.pipe';
import { Truncatepipe } from 'src/app/pipe/truncate.pipe';

@Component({
    selector: 'app-recon-rule-explorer',
    imports: [
        NgApexchartsModule,
        MaterialModule, TablerIconsModule,
        CommonModule, 
        StatusPipe, 
        ScriptTypePipe,
        Truncatepipe
    ],
        templateUrl: './recon-rule-explorer.html' ,
        styleUrl: './recon-rule-explorer.scss'
})

export class ReconRuleExplorer implements OnInit {

    displayedColumns: string[] = ['rulename','assign'];
    isLoading = signal(false);
    @Output() newTask = new EventEmitter<any> ();
    dataSource = signal<ReconRuleScriptData[]>([]);
    total = signal(0);
    size = signal(10);
    page = signal(1);
    totalPages = computed(() => Math.ceil(this.total() / this.size()));

    constructor(private reconRuleScriptService: ReconRuleScriptService,
                private refreshService: RefreshService, 
                private dialog: MatDialog) {
                }

    ngOnInit(): void {
        this.loadFiles({});
        this.refreshService.refresh$.subscribe(() => {
        this.loadFiles({});
        });
    }

    loadFiles(param: any) {
        this.isLoading.set(true);
        const filterJSON : Record<string, any> = {};
        filterJSON['page'] = this.page() ;
        filterJSON[' size'] = this.size();

        for (const key of Object.keys(param)){
            filterJSON[String(key)] = param[key];
        }

        this.reconRuleScriptService.getReconRuleScriptData(filterJSON). subscribe({

            next: (res: PaginatedReconRuleScriptDataResponse) => {
                this.dataSource.set(res.data);
                this.total.set(res.total);
                this.isLoading.set(false);
            },
            
            error: (err:any) => {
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

    assign(reconRulescriptData: ReconRuleScriptData) {
        this.newTask.emit (reconRulescriptData)
    }

    trackByFileId(index: number, item: any): number {
        return item.id;
    }
}