import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';

interface DoctorResponse {
  id: string;
  email: string;
  name: string;
  doctorId: string;
  specialization: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/doctors`;
  private currentDoctorSubject = new BehaviorSubject<DoctorResponse | null>(null);
  public currentDoctor$ = this.currentDoctorSubject.asObservable();

  constructor(private http: HttpClient) {
    const storedDoctor = localStorage.getItem('currentDoctor');
    if (storedDoctor) {
      this.currentDoctorSubject.next(JSON.parse(storedDoctor));
    }
  }

  signup(data: any): Observable<DoctorResponse> {
    return this.http.post<DoctorResponse>(`${this.apiUrl}/signup`, data).pipe(
      tap(doctor => {
        localStorage.setItem('currentDoctor', JSON.stringify(doctor));
        this.currentDoctorSubject.next(doctor);
      })
    );
  }

  login(email: string, password: string): Observable<DoctorResponse> {
    return this.http.post<DoctorResponse>(`${this.apiUrl}/login`, { email, password }).pipe(
      tap(doctor => {
        localStorage.setItem('currentDoctor', JSON.stringify(doctor));
        this.currentDoctorSubject.next(doctor);
      })
    );
  }

  logout(): void {
    localStorage.removeItem('currentDoctor');
    this.currentDoctorSubject.next(null);
  }

  isLoggedIn(): boolean {
    return !!this.currentDoctorSubject.value;
  }

  getCurrentDoctor(): DoctorResponse | null {
    return this.currentDoctorSubject.value;
  }
}