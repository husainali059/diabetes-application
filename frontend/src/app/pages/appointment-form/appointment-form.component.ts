import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { Doctor, Patient, Appointment, AppointmentStatus, CreateAppointmentDto } from '../../models';
import { DoctorService } from '../../services/doctor.service';
import { PatientService } from '../../services/patient.service';
import { AppointmentService } from '../../services/appointment.service';
import { FindPipe } from '../../shared/pipes/find.pipe';

@Component({
  selector: 'app-appointment-form',
  standalone: true,
  imports: [CommonModule, FormsModule, FindPipe],
  templateUrl: './appointment-form.component.html',
  styleUrls: ['./appointment-form.component.scss']
})
export class AppointmentFormComponent implements OnInit {
  doctors$: Observable<Doctor[]>;
  patients$: Observable<Patient[]>;
  
  appointmentForm = {
    patientId: '',
    doctorId: '',
    date: '',
    time: '',
    duration: 30,
    type: 'consultation' as 'consultation' | 'follow-up' | 'emergency',
    notes: ''
  };

  appointmentTypes = [
    { value: 'consultation', label: 'Consultation' },
    { value: 'follow-up', label: 'Follow-up' },
    { value: 'emergency', label: 'Emergency' }
  ];

  durations = [
    { value: 15, label: '15 minutes' },
    { value: 30, label: '30 minutes' },
    { value: 45, label: '45 minutes' },
    { value: 60, label: '1 hour' },
    { value: 90, label: '1.5 hours' }
  ];

  availableTimeSlots: string[] = [];
  isLoading = false;
  minDate: string = new Date().toISOString().split('T')[0];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private doctorService: DoctorService,
    private patientService: PatientService,
    private appointmentService: AppointmentService
  ) {
    this.doctors$ = this.doctorService.getDoctors();
    this.patients$ = this.patientService.getPatients();
  }

  ngOnInit(): void {
    // Check if patient ID was passed as query parameter
    const patientId = this.route.snapshot.queryParamMap.get('patientId');
    if (patientId) {
      this.appointmentForm.patientId = patientId;
    }

    // Set default date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    this.appointmentForm.date = tomorrow.toISOString().split('T')[0];
  }

  onDoctorChange(): void {
    this.loadAvailableTimeSlots();
  }

  onDateChange(): void {
    this.loadAvailableTimeSlots();
  }

  loadAvailableTimeSlots(): void {
    if (!this.appointmentForm.doctorId || !this.appointmentForm.date) {
      this.availableTimeSlots = [];
      return;
    }

    const selectedDate = new Date(this.appointmentForm.date);
    this.appointmentService.getAvailableTimeSlots(this.appointmentForm.doctorId, selectedDate)
      .subscribe(slots => {
        this.availableTimeSlots = slots;
        // Reset selected time if it's no longer available
        if (!slots.includes(this.appointmentForm.time)) {
          this.appointmentForm.time = '';
        }
      });
  }

  onSubmit(): void {
    if (!this.isFormValid()) {
      return;
    }

    this.isLoading = true;

    // Create appointment data that matches the backend DTO
    const appointmentData: CreateAppointmentDto = {
      patientId: this.appointmentForm.patientId,
      doctorId: this.appointmentForm.doctorId,
      date: this.appointmentForm.date,
      time: this.appointmentForm.time,
      duration: this.appointmentForm.duration,
      type: this.appointmentForm.type,
      status: 'SCHEDULED' as AppointmentStatus,
      notes: this.appointmentForm.notes
    };

    this.appointmentService.createAppointment(appointmentData).subscribe({
      next: (createdAppointment) => {
        console.log('Appointment created:', createdAppointment);
        this.router.navigate(['/appointments']);
      },
      error: (error) => {
        console.error('Error creating appointment:', error);
        this.isLoading = false;
      }
    });
  }

  isFormValid(): boolean {
    return !!(
      this.appointmentForm.patientId &&
      this.appointmentForm.doctorId &&
      this.appointmentForm.date &&
      this.appointmentForm.time &&
      this.appointmentForm.duration > 0
    );
  }

  cancel(): void {
    this.router.navigate(['/appointments']);
  }

  getDoctorName(doctorId: string): string {
    if (!doctorId) return '';
    // Find the doctor from the doctors$ observable
    let doctorName = '';
    this.doctors$.subscribe(doctors => {
      const doctor = doctors.find(d => d.id === doctorId);
      if (doctor) {
        doctorName = `Dr. ${doctor.firstName} ${doctor.lastName}`;
      }
    });
    return doctorName;
  }

  getPatientName(patientId: string): string {
    if (!patientId) return '';
    // Find the patient from the patients$ observable
    let patientName = '';
    this.patients$.subscribe(patients => {
      const patient = patients.find(p => p.id === patientId);
      if (patient) {
        patientName = `${patient.user.firstName} ${patient.user.lastName}`;
      }
    });
    return patientName;
  }
}
