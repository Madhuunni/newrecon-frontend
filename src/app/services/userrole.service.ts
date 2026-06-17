import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { defaults } from '../config';
import { KeyValueResponse } from './appcfg.service';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UserRoleService {
  private apiUrl = defaults.apiURL + '/userrole';

  constructor(private http: HttpClient) {}

   getUserRole(): Observable<KeyValueResponse[]> {
      return this.http.get<KeyValueResponse[]>(this.apiUrl + '/readall');
  }

}
