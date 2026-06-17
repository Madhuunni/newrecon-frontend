import { Component, OnInit,signal, computed } from '@angular/core';
import { NgApexchartsModule } from 'ng-apexcharts';
import { TablerIconsModule } from 'angular-tabler-icons';
import { CommonModule } from '@angular/common';
import { MaterialModule } from 'src/app/material.module';
import { ClientData, PaginatedClientDataResponse, ClientManagementService } from '@services/clientmangement.service';
import { RefreshService } from '@services/refreshnotification.service';
import { MatDialog } from '@angular/material/dialog';
import { StatusPipe } from 'src/app/pipe/status.pipe'

@Component({
  selector: 'app-clientmanagement-list',
  imports: [
    NgApexchartsModule,
    MaterialModule,
    TablerIconsModule,
    CommonModule,
    StatusPipe
  ],
  templateUrl: './clientmanagement-list.html',
  styleUrl: './clientmanagement-list.scss'
})
export class ClientManagementList implements OnInit {

  displayedColumns: string[] = ['clientid', 'clientname' , 'description', 'status', 'add_user'];
  isLoading = signal(false);

  dataSource = signal<ClientData[]>([]);
  total = signal(0);
  size = signal(10);
  page = signal(1);
  totalPages = computed(() => Math.ceil(this.total() / this.size()));
  constructor(private clientManagementService: ClientManagementService,
              private refreshService: RefreshService,
              private dialog: MatDialog) {
  }

  ngOnInit(): void {
    this.loadFiles();
    this.refreshService.refresh$.subscribe(() => {
      this.loadFiles();
    });    
  }

  loadFiles() {
    this.isLoading.set(true);
    this.clientManagementService.getClientData(this.page(), this.size()).subscribe({
      next: (res: PaginatedClientDataResponse) => {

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

  openDialog(){}


  showUserRole(client : ClientData){
    console.log('showUserRole', client)
    this.refreshService.notifyRefresh({
        payload: {page:'USER_ROLE_MANAGEMENT', data : client}        
      });
  }
}
