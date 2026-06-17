import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { defaults } from '../config';
import { HttpClient, HttpParams } from '@angular/common/http';

export type jsonType = { [key: string]: any };

export interface ReconBatchData {
  id?: number;
  report_query : jsonType;
  report_status : string;
  matched : number;
  unmatched : number;
  generated_by : string;
  generated_timestamp : string;
}

export interface PaginatedReconBatchDataResponse {
  total: number;
  page: number;
  size: number;
  data: ReconBatchData[];
}

@Injectable({
  providedIn: 'root'
})
export class ProcessReconService {
  private apiUrl = defaults.apiURL + '/processrecon';

  constructor(private http: HttpClient) {}


  generateReport(formData: FormData): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/generate_report`, formData );
  }

  getReconReport(page:number, size: number): Observable<PaginatedReconBatchDataResponse> {
      let params = new HttpParams()
        .set('page', page.toString())
        .set('size', size.toString());
        return this.http.get<PaginatedReconBatchDataResponse>(this.apiUrl + '/readall', { params });
  }
  


}
