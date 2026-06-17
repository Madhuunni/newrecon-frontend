import { Component, OnInit,signal, computed } from '@angular/core';
import { NgApexchartsModule } from 'ng-apexcharts';
import { TablerIconsModule } from 'angular-tabler-icons';
import { CommonModule } from '@angular/common';
import { MaterialModule } from 'src/app/material.module';
import { PaginatedUserDataResponse, UserData } from '@services/usermangement.service';
import { ClientUserManagementService } from '@services/clientusermangement.service';
import { RefreshService } from '@services/refreshnotification.service';
import { MatDialog } from '@angular/material/dialog';
import { StatusPipe } from 'src/app/pipe/status.pipe'

@Component({
  selector: 'app-clientuser-list',
  imports: [
    NgApexchartsModule,
    MaterialModule,
    TablerIconsModule,
    CommonModule,
    StatusPipe
  ],
  templateUrl: './clientuser-list.html',
  styleUrl: './clientuser-list.scss'
})
export class ClientUserList implements OnInit {

  displayedColumns: string[] = [ 'username', 'usermail' , 'eff_status', 'remove_user'];
  isLoading = signal(false);

  dataSource = signal<UserData[]>([]);
  total = signal(0);
  size = signal(10);
  page = signal(1);
  totalPages = computed(() => Math.ceil(this.total() / this.size()));
  constructor(private clientUserManagementService: ClientUserManagementService,
              private refreshService: RefreshService,
              private dialog: MatDialog) {
  }

  ngOnInit(): void {
    this.loadClientUser();
    this.refreshService.refresh$.subscribe(() => {
      this.loadClientUser();
    });    
  }

  loadClientUser() {
    this.isLoading.set(true);
    this.clientUserManagementService.getUserData(this.page(), this.size()).subscribe({
      next: (res: PaginatedUserDataResponse) => {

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
      this.loadClientUser();
    }
  }

  prevPage() {
    if (this.page() > 1) {
      this.page.update(p => p - 1);
      this.loadClientUser();
    }
  }  

  trackByFileId(index: number, item: any): number {
    return item.id;
  }

  
  openDialog() {
  }
    
  openSearchDialog() {
    
  }


}
