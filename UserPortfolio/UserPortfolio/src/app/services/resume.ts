import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ResumeService {
  private apiUrl = 'http://localhost:3000/api/resume'; 
  private getUrl = 'http://localhost:3000/api/resumesForAdmin'; 
  private getUsersUrl = 'http://localhost:3000/api/users'; 
  private makeAdminUrl = 'http://localhost:3000/api/makeAdmin'; 
 // private getResumeById = 'http://localhost:3000/api/preview'; 

  constructor(private http: HttpClient) {}

  saveResume(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

  getResumesForAdmin(): Observable<any> {
    return this.http.get<any>(this.getUrl);
  }

  getUsers(): Observable<any> {
    return this.http.get<any>(this.getUsersUrl);
  }
 getLatestResume(): Observable<any> {
  return this.http.get<any>('http://localhost:3000/api/latestResume');
}
getResumeById(id: number): Observable<any> {
  return this.http.get(`${this.apiUrl}/${id}`); // assumes backend route: GET /api/resume/:id
}
 makeAdmin(userId: number): Observable<any> {
  return this.http.put(`${this.makeAdminUrl}/${userId}`, {}); 
}

deleteUser(userId: number): Observable<any> {
  return this.http.delete(`${this.apiUrl}/deleteUser/${userId}`);
}


}
