import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { DoctorService } from '../../services/doctor.service';
import { Doctor } from '../../models';

@Component({
  selector: 'app-doctors',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './doctors.component.html',
  styleUrls: ['./doctors.component.scss']
})
export class DoctorsComponent implements OnInit {
  doctors$: Observable<Doctor[]>;
  searchQuery = '';
  selectedSpecialty = '';
  specialties = ['All', 'Cardiology', 'Dermatology', 'Neurology', 'Pediatrics', 'Orthopedics', 'Internal Medicine'];

  constructor(
    private doctorService: DoctorService,
    private router: Router
  ) {
    this.doctors$ = this.doctorService.getDoctors();
  }

  ngOnInit(): void {}

  onSearch(): void {
    // In a real app, this would filter the doctors
    console.log('Searching for:', this.searchQuery);
  }

  onSpecialtyChange(): void {
    // In a real app, this would filter by specialty
    console.log('Filter by specialty:', this.selectedSpecialty);
  }

  viewDoctorProfile(doctorId: string): void {
    this.router.navigate(['/doctors/' + doctorId]);
  }

  addNewDoctor(): void {
    this.router.navigate(['/doctors/new']);
  }
}
