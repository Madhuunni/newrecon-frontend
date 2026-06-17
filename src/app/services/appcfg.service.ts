import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { defaults } from '../config';
import { HttpClient, HttpParams } from '@angular/common/http';

export interface KeyValueResponse {
  key: string;
  value: string;
}

@Injectable({
  providedIn: 'root'
})
export class AppCfgService {
  private apiUrl = defaults.apiURL + '/applicationcfg';

  constructor(private http: HttpClient) {}

   getAppCfg(cfgkey : string): Observable<KeyValueResponse[]> {
    let params = new HttpParams()
      .set('cfgkey', cfgkey);
      return this.http.get<KeyValueResponse[]>(this.apiUrl + '/readcfg', { params });
  }

}
