import { Component, OnInit,signal, computed, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { MaterialModule } from 'src/app/material.module';
import { UserManagementService, PaginatedUserDataResponse, UserData } from '@services/usermangement.service';
import { RefreshService } from '@services/refreshnotification.service';
import { StatusPipe } from 'src/app/pipe/status.pipe'
import { UserRoleService } from '@services/userrole.service'


@Component({
  selector: 'app-usersearch-result-dialog',
  standalone: true,
  imports: [
    MatDialogModule,
    ReactiveFormsModule,
    MaterialModule,
    CommonModule,
    StatusPipe
  ],
  templateUrl: './usersearch-result-list.html',
  styles : [`
    .dialog-content {padding : 40px} 
    .font-semibold{padding-bottom: 5px}
    `]
})
export class UserSearchDialogComponent implements OnInit {
  selectionform!: FormGroup;
  selectedPayload:any = {};
  displayedColumns: string[] = [ 'username', 'usermail' , 'eff_status', 'assign_user'];
  isLoading = signal(false);
  currentView : string = 'UserList';
  dataSource = signal<UserData[]>([]);
  total = signal(0);
  size = signal(5);
  page = signal(1);
  totalPages = computed(() => Math.ceil(this.total() / this.size()));  
  roleData : any = [{}]
  constructor(
    private fb: FormBuilder,   
    private userManagementService: UserManagementService,
    private userRoleService: UserRoleService,
    private refreshService: RefreshService,
    public dialogRef: MatDialogRef<UserSearchDialogComponent>,
    private statusPipe: StatusPipe,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.userRoleService.getUserRole().subscribe({
          next: (res: any) => {
            this.roleData = res
            
          },
          error: (err) => {
            console.error(err)      
    
          }
        });  
  }


  ngOnInit(): void {
    this.loadUsers();
    this.refreshService.refresh$.subscribe(() => {
      this.loadUsers();
    });    
  }

  loadUsers() {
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
      this.loadUsers();
    }
  }

  prevPage() {
    if (this.page() > 1) {
      this.page.update(p => p - 1);
      this.loadUsers();
    }
  }  

  trackByFileId(index: number, item: any): number {
    return item.id;
  }

  addUser(user:any){
      const payload = {
      userid:user.id
    };

    this.dialogRef.close(payload);   
  }

  selectUser(user:any){
    console.log(user)
    this.selectedPayload = { 
      userid:user.id
    };
    this.selectionform = this.fb.group({
        username: [user.username],
        email: [user.usermail],
        status : [this.statusPipe.transform(user.eff_status)],
        role:['']
    });

    this.currentView = 'UserSelection';
  }

}