import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { defaults } from '../config';
import { HttpClient, HttpParams } from '@angular/common/http';
export interface FileUploads {
  id?: number;            
  recon_file_type: string;
  recon_file_desc: string;
  upload_file_name?: string;     
  upload_file_type?: string;     
}


export interface PaginatedFileUploadResponse {
  total: number;
  page: number;
  size: number;
  data: FileUploads[];
}


@Injectable({
  providedIn: 'root'
})
export class FileUploadService {
  private apiUrl = defaults.apiURL + '/fileuploads';

  constructor(private http: HttpClient) {}


  uploadFileData(formData: FormData): Observable<any> {
    return this.http.post<FileUploads>(`${this.apiUrl}/upload`, formData );
  }

  getFileUploads(page:number, size: number): Observable<PaginatedFileUploadResponse> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
      return this.http.get<PaginatedFileUploadResponse>(this.apiUrl + '/readall', { params });
  }

}
