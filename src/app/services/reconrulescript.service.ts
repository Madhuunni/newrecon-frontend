import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { defaults } from '../config';
import { HttpClient, HttpParams } from '@angular/common/http';

export interface ReconRuleScriptData {
  id: number;
  client_id : string;
  rulename : string;
  descr : string;
  script_type : string;
  script : string;
  status : string;
}

export interface PaginatedReconRuleScriptDataResponse {
  total: number;
  page: number;
  size: number;
  data: ReconRuleScriptData[];
}

@Injectable({
  providedIn: 'root'
})
export class ReconRuleScriptService {
  private apiUrl = defaults.apiURL + '/rule';

  constructor(private http: HttpClient) {}

  getReconRuleScriptData(filters : Record<string,any>):
    Observable<PaginatedReconRuleScriptDataResponse> {

    return this.http.post<PaginatedReconRuleScriptDataResponse>(this.apiUrl + '/readall', filters);
  }

  saveReconRules(formData: FormData): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/save`, formData);
  }
}