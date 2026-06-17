import { Component, OnInit,signal, computed } from '@angular/core';
import { NgApexchartsModule } from 'ng-apexcharts';
import { TablerIconsModule } from 'angular-tabler-icons';
import { CommonModule } from '@angular/common';
import { MaterialModule } from 'src/app/material.module';
import { UserManagementService, PaginatedUserDataResponse, UserData } from '@services/usermangement.service';
import { RefreshService } from '@services/refreshnotification.service';
import { MatDialog } from '@angular/material/dialog';
import { NewUserDialogComponent } from 'src/app/pages/admin/usermanagement/dialog/newuser/newuser-dialog.component'
import { EditUserDialogComponent } from 'src/app/pages/admin/usermanagement/dialog/edituser/edituser-dialog.component';
import { StatusPipe } from 'src/app/pipe/status.pipe'

@Component({
  selector: 'app-usermanagement-list',
  imports: [
    NgApexchartsModule,
    MaterialModule,
    TablerIconsModule,
    CommonModule,
    NewUserDialogComponent,
    EditUserDialogComponent,
    StatusPipe
  ],
  templateUrl: './usermanagement-list.html',
  styleUrl: './usermanagement-list.scss'
})
export class UserManagementList implements OnInit {

  displayedColumns: string[] = [ 'username', 'usermail' , 'eff_status', 'admin_user','edit_user'];
  isLoading = signal(false);

  dataSource = signal<UserData[]>([]);
  total = signal(0);
  size = signal(10);
  page = signal(1);
  totalPages = computed(() => Math.ceil(this.total() / this.size()));
  constructor(private userManagementService: UserManagementService,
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
    this.userManagementService.getUserData(this.page(), this.size()).subscribe({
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

  
  openDialog() {
    const dialogRef = this.dialog.open(NewUserDialogComponent, {
      width: '400px',
      data: {
        title: 'New User'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
        console.log('Dialog result:', result);
      });
  }
    
  openEditDialog(user: UserData) {
    const dialogRef = this.dialog.open(EditUserDialogComponent, {
      width: '400px',
      data: user 
    });

    dialogRef.afterClosed().subscribe(() => {
      console.log('Edit dialog closed');
    });
  }


}
