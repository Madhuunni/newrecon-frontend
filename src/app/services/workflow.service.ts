import { Injectable } from '@angular/core'; 
import {Observable } from 'rxjs'; 
import {defaults} from '../config';
import {HttpClient, HttpParams} from '@angular/common/http'; 
import { KeyValueResponse } from '@services/appcfg.service';

@Injectable({
providedIn: 'root'
})

export class WorkflowService {

    private apiurl = defaults.apiURL + '/workflow';
    constructor(private http: HttpClient) {}

    getWorkflowDetails(): Observable<KeyValueResponse[]> {
        return this.http.get<KeyValueResponse[]>(this.apiurl + '/readall');
    }

    getWorkflowRulesDetails(workFlowId : number): Observable<any> {
        let params = new HttpParams().set('workflowId', workFlowId.toString());
        return this.http.get<any>(this.apiurl + '/readwackflowcules', { params });
    }

    saveWorkflow(formData: FormData): Observable<any> {
        return this.http.post<any>(`${this.apiurl}/save`, formData) ;
    }

    saveWorkflowRules(payload: any): Observable<any> {
        return this.http.post<any>(`${this.apiurl}/saverules`, payload,
        {headers: {'Content-Type': 'application/json'}});
    }
}
    