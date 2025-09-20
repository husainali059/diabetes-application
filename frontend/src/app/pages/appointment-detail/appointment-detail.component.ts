import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { Appointment, AppointmentView } from '../../models';
import { AppointmentService } from '../../services/appointment.service';

@Component({
  selector: 'app-appointment-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './appointment-detail.component.html',
  styleUrls: ['./appointment-detail.component.scss']
})
export class AppointmentDetailComponent implements OnInit {
  appointmentId!: string;
  appointment$!: Observable<Appointment | undefined>;
  
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private appointmentService: AppointmentService
  ) {}

  ngOnInit(): void {
  this.appointmentId = this.route.snapshot.paramMap.get('id')!;
  console.log('Appointment ID:', this.appointmentId);
  this.appointment$ = this.appointmentService.getAppointmentById(this.appointmentId);
  }

  goBack(): void {
    this.router.navigate(['/appointments']);
  }

  editAppointment(): void {
    // Navigate to edit form (not implemented yet)
    console.log('Edit appointment:', this.appointmentId);
  }

  startSoapNote(): void {
    this.router.navigate(['/soap-note/' + this.appointmentId]);
  }

  formatDateTime(date: Date): string {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  }

  getStatusClass(status: string): string {
    const statusClasses: Record<string, string> = {
      'scheduled': 'scheduled',
      'confirmed': 'confirmed',
      'in-progress': 'in-progress',
      'completed': 'completed',
      'cancelled': 'cancelled',
      'no-show': 'no-show'
    };
    return statusClasses[status] || 'scheduled';
  }
}
