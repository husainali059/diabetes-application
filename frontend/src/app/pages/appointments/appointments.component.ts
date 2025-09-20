import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AppointmentService } from '../../services/appointment.service';
import { AppointmentView, AppointmentStatus } from '../../models';

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './appointments.component.html',
  styleUrls: ['./appointments.component.scss']
})
export class AppointmentsComponent implements OnInit {
  appointments$: Observable<AppointmentView[]>;
  searchQuery = '';
  selectedStatus: AppointmentStatus | 'All' = 'All';
  selectedDate = '';
  statusOptions: (AppointmentStatus | 'All')[] = ['All', 'SCHEDULED', 'CONFIRMED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED', 'NO_SHOW'];

  constructor(
    private appointmentService: AppointmentService,
    private router: Router
  ) {
    this.appointments$ = this.appointmentService.getAppointmentViews();
  }

  ngOnInit(): void {
    // Set today's date as default
    const today = new Date();
    this.selectedDate = today.toISOString().split('T')[0];
  }

  onSearch(): void {
    console.log('Searching for:', this.searchQuery);
  }

  onStatusChange(): void {
    console.log('Filter by status:', this.selectedStatus);
  }

  onDateChange(): void {
    console.log('Filter by date:', this.selectedDate);
  }

  viewAppointmentDetails(appointmentId: string): void {
    this.router.navigate(['/appointment/' + appointmentId]);
  }

  scheduleNewAppointment(): void {
    this.router.navigate(['/appointment/new']);
  }

  updateAppointmentStatus(appointmentId: string, status: AppointmentStatus): void {
    // In a real app, this would call the service
    console.log('Update appointment status:', appointmentId, status);
  }

  getStatusClass(status: AppointmentStatus): string {
    const statusClasses: Record<AppointmentStatus, string> = {
      'SCHEDULED': 'scheduled',
      'CONFIRMED': 'confirmed',
      'IN_PROGRESS': 'in-progress',
      'COMPLETED': 'completed',
      'CANCELLED': 'cancelled',
      'NO_SHOW': 'no-show'
    };
    return statusClasses[status] || 'scheduled';
  }

  formatTime(date: Date): string {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  }

  isToday(date: Date): boolean {
    const today = new Date();
    const appointmentDate = new Date(date);
    return today.toDateString() === appointmentDate.toDateString();
  }

  isUpcoming(date: Date): boolean {
    const now = new Date();
    return new Date(date) > now;
  }
}
