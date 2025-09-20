import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { Observable, of } from 'rxjs';
import { Patient, AppointmentWithDetails } from '../../models';
import { PatientService } from '../../services/patient.service';
import { AppointmentService } from '../../services/appointment.service';

@Component({
  selector: 'app-patient-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './patient-view.component.html',
  styleUrls: ['./patient-view.component.scss']
})
export class PatientViewComponent implements OnInit {
  patientId!: string;
  patient$!: Observable<Patient | undefined>;
  appointments: AppointmentWithDetails[] = [];
  isLoading = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private patientService: PatientService,
    private appointmentService: AppointmentService
  ) {}

  ngOnInit(): void {
    this.patientId = this.route.snapshot.paramMap.get('id')!;
    if (this.patientId) {
      this.loadPatient();
      this.loadAppointments();
    }
  }

  loadPatient(): void {
    this.patient$ = this.patientService.getPatientById(this.patientId);
  }

  loadAppointments(): void {
    this.isLoading = true;
    this.appointmentService.getAppointmentsByPatient(this.patientId).subscribe({
      next: (appointments) => {
        // Sort appointments by date (most recent first)
        this.appointments = appointments.sort((a, b) => 
          new Date(b.date).getTime() - new Date(a.date).getTime()
        );
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading appointments:', error);
        this.isLoading = false;
      }
    });
  }

  // Helper method to convert string or array to array
  toArray(value: string[] | string | undefined): string[] {
    if (!value) return [];
    if (Array.isArray(value)) return value;
    return [value];
  }

  editPatient(): void {
    this.router.navigate(['/patients', this.patientId, 'edit']);
  }

  writePrescription(): void {
    // Navigate to prescription form
    this.router.navigate(['/prescriptions/new'], { 
      queryParams: { patientId: this.patientId } 
    });
  }

  scheduleAppointment(): void {
    this.router.navigate(['/appointment/new'], { 
      queryParams: { patientId: this.patientId } 
    });
  }

  goBack(): void {
    this.router.navigate(['/patients']);
  }

  calculateAge(dateOfBirth: Date): number {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  getAppointmentStatusClass(status: string): string {
    switch (status) {
      case 'SCHEDULED': return 'status-scheduled';
      case 'IN_PROGRESS': return 'status-in-progress';
      case 'COMPLETED': return 'status-completed';
      case 'CANCELLED': return 'status-cancelled';
      default: return 'status-default';
    }
  }

  getDoctorName(appointment: AppointmentWithDetails): string {
    if (appointment.doctor?.firstName && appointment.doctor?.lastName) {
      return `${appointment.doctor.firstName} ${appointment.doctor.lastName}`;
    } else if (appointment.doctor?.name) {
      return appointment.doctor.name;
    } else {
      return 'Unknown Doctor';
    }
  }
}
