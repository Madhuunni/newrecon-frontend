import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { defaults } from '../config';
import { HttpClient, HttpParams } from '@angular/common/http';

export interface InternalData {
    id: number;
    from_date : string;
    to_date :  string;
    account :  string;
    bankname :  string;
    branchname :  string;
    amount :  number;
}

export interface PaginatedInternalDataResponse {
  total: number;
  page: number;
  size: number;
  data: InternalData[];
}

@Injectable({
  providedIn: 'root'
})
export class InternalDataService {
  private apiUrl = defaults.apiURL + '/internaldata';

  constructor(private http: HttpClient) {}

 
  getInternalData(page:number, size: number): Observable<PaginatedInternalDataResponse> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
      return this.http.get<PaginatedInternalDataResponse>(this.apiUrl + '/readall', { params });
  }

}
