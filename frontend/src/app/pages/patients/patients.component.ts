import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AvatarComponent } from '../../shared/components/avatar/avatar.component';
import { PatientService } from '../../services/patient.service';
import { Patient } from '../../models';

@Component({
  selector: 'app-patients',
  standalone: true,
  imports: [CommonModule, FormsModule, AvatarComponent],
  templateUrl: './patients.component.html',
  styleUrls: ['./patients.component.scss']
})
export class PatientsComponent implements OnInit {
  patients$: Observable<Patient[]>;
  searchQuery = '';
  selectedStatus = 'All';
  statusOptions = ['All', 'Active', 'Inactive', 'New'];

  constructor(
    private patientService: PatientService,
    private router: Router
  ) {
    this.patients$ = this.patientService.getPatients();
  }

  ngOnInit(): void {}

  onSearch(): void {
    console.log('Searching for:', this.searchQuery);
  }

  onStatusChange(): void {
    console.log('Filter by status:', this.selectedStatus);
  }

  viewPatientProfile(patientId: string): void {
    this.router.navigate(['/patients', patientId]);
  }

  editPatient(patientId: string): void {
    this.router.navigate(['/patients', patientId, 'edit']);
  }

  addNewPatient(): void {
    this.router.navigate(['/patients/new']);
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

  // Helper method to convert string or array to array
  toArray(value: string[] | string | undefined): string[] {
    if (!value) return [];
    if (Array.isArray(value)) return value;
    return [value];
  }

  scheduleAppointment(patientId: string): void {
    this.router.navigate(['/appointment/new'], { 
      queryParams: { patientId } 
    });
  }
}
