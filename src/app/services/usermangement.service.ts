import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { defaults } from '../config';
import { HttpClient, HttpParams } from '@angular/common/http';

export interface UserData {
    id: number;
    username : string;
    usermail :  string;
    password : string;
    eff_status :  string;
    admin_user :  string;
}


export interface PaginatedUserDataResponse {
  total: number;
  page: number;
  size: number;
  data: UserData[];
}

@Injectable({
  providedIn: 'root'
})
export class UserManagementService {
  private apiUrl = defaults.apiURL + '/users';

  constructor(private http: HttpClient) {}

  getUserData(page:number, size: number): Observable<PaginatedUserDataResponse> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
      return this.http.get<PaginatedUserDataResponse>(this.apiUrl + '/readall', { params });
  }

  saveUserData(payload: any): Observable<any> {
    return this.http.post<UserData>(`${this.apiUrl}/createuser`, payload, 
    {
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

    updateUserData(payload: any): Observable<any> {
    return this.http.post<UserData>(`${this.apiUrl}/updateuser`, payload, 
    {
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

  

}
