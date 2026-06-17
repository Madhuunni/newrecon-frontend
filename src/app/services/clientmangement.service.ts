import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { defaults } from '../config';
import { HttpClient, HttpParams } from '@angular/common/http';

export interface ClientData {
    id: number;
    name : string;
    descr :  string;
    status : string;
}



export interface PaginatedClientDataResponse {
  total: number;
  page: number;
  size: number;
  data: ClientData[];
}

@Injectable({
  providedIn: 'root'
})
export class ClientManagementService {
  private apiUrl = defaults.apiURL + '/client';

  constructor(private http: HttpClient) {}

  getClientData(page:number, size: number): Observable<PaginatedClientDataResponse> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
      return this.http.get<PaginatedClientDataResponse>(this.apiUrl + '/readall', { params });
  }

  saveClientData(payload: any): Observable<any> {
    return this.http.post<ClientData>(`${this.apiUrl}/create`, payload, 
    {
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

    updateClientData(payload: any): Observable<any> {
    return this.http.post<ClientData>(`${this.apiUrl}/update`, payload, 
    {
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

  

}
