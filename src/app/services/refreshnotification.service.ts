import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

export interface RefreshContext {
  payload?: any;
}

@Injectable({ providedIn: 'root' })
export class RefreshService {
  private refreshSource = new Subject<RefreshContext>();
  refresh$ = this.refreshSource.asObservable();

  notifyRefresh(context: RefreshContext) {
    this.refreshSource.next(context);
  }
}
