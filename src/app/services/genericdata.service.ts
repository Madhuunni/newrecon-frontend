
import { Injectable } from '@angular/core'; 
import { Observable } from 'rxjs'; 
import { defaults} from '../config';
import {HttpClient, HttpParams } from '@angular/common/http';

export interface GenericData {
  id?: number;
  [key:string] : any;
}

export interface PaginatedGenericDataResponse {
  total: number; 
  page: number; 
  size: number;
  data: GenericData[];
}
@Injectable({
  providedIn: 'root'
})

export class GenericDataService {
  private apiurl = defaults. apiURL + '/genericdata';

  constructor(private http: HttpClient) {}

  getGenericData(filters : Record<string,any>): Observable<PaginatedGenericDataResponse> {
    return this.http.post<PaginatedGenericDataResponse>(this.apiurl + '/readall', filters );
  }
}