import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { defaults } from '../config';
import { HttpClient, HttpParams } from '@angular/common/http';

export interface BankData {
    id: number;
    from_date : string;
    to_date :  string;
    account :  string;
    bankname :  string;
    branchname :  string;
    amount :  number;
}

export interface PaginatedBankDataResponse {
  total: number;
  page: number;
  size: number;
  data: BankData[];
}

@Injectable({
  providedIn: 'root'
})
export class BankService {
  private apiUrl = defaults.apiURL + '/bankdata';

  constructor(private http: HttpClient) {}

 
  getBankData(page:number, size: number): Observable<PaginatedBankDataResponse> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
      return this.http.get<PaginatedBankDataResponse>(this.apiUrl + '/readall', { params });
  }

}
