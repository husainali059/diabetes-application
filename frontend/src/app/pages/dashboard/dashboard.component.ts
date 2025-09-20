import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Observable, combineLatest, map } from 'rxjs';
import { DoctorService } from '../../services/doctor.service';
import { PatientService } from '../../services/patient.service';
import { AppointmentService } from '../../services/appointment.service';
import { AppointmentWithDetails, DoctorWithStats, PatientWithLastVisit } from '../../models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  currentDate = new Date();
  
  dashboardStats$!: Observable<{
    todayAppointments: number;
    totalDoctors: number;
    totalPatients: number;
    upcomingAppointments: number;
  }>;
  
  todayAppointments$!: Observable<AppointmentWithDetails[]>;
  recentPatients$!: Observable<PatientWithLastVisit[]>;

  constructor(
    private doctorService: DoctorService,
    private patientService: PatientService,
    private appointmentService: AppointmentService
  ) {}

  ngOnInit() {
    this.loadDashboardData();
  }

  private loadDashboardData() {
    // Load dashboard statistics
    this.dashboardStats$ = combineLatest([
      this.appointmentService.getTodaysAppointments(),
      this.doctorService.getDoctors(),
      this.patientService.getPatients(),
      this.appointmentService.getUpcomingAppointments()
    ]).pipe(
      map(([todayAppointments, doctors, patients, upcomingAppointments]) => ({
        todayAppointments: todayAppointments.length,
        totalDoctors: doctors.length,
        totalPatients: patients.length,
        upcomingAppointments: upcomingAppointments.length
      }))
    );

    // Load today's appointments
    this.todayAppointments$ = this.appointmentService.getTodaysAppointments();

    // Load recent patients
    this.recentPatients$ = this.patientService.getPatientsWithLastVisit();
  }

  trackByAppointmentId(index: number, appointment: AppointmentWithDetails): string {
    return appointment.id;
  }

  trackByPatientId(index: number, patient: PatientWithLastVisit): string {
    return patient.id;
  }

  getAge(dateOfBirth: Date): number {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  }
}
