import { Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';
import { LoginGuard } from './guards/login.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.component').then(c => c.LoginComponent),
    canActivate: [LoginGuard]
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard.component').then(c => c.DashboardComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'doctors',
    loadComponent: () => import('./pages/doctors/doctors.component').then(c => c.DoctorsComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'doctors/new',
    loadComponent: () => import('./pages/doctor-form/doctor-form.component').then(c => c.DoctorFormComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'doctors/:id',
    loadComponent: () => import('./pages/doctor-form/doctor-form.component').then(c => c.DoctorFormComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'patients',
    loadComponent: () => import('./pages/patients/patients.component').then(c => c.PatientsComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'patients/new',
    loadComponent: () => import('./pages/patient-form/patient-form.component').then(c => c.PatientFormComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'patients/:id',
    loadComponent: () => import('./pages/patient-view/patient-view.component').then(c => c.PatientViewComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'patients/:id/edit',
    loadComponent: () => import('./pages/patient-form/patient-form.component').then(c => c.PatientFormComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'appointments',
    loadComponent: () => import('./pages/appointments/appointments.component').then(c => c.AppointmentsComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'appointments/new',
    loadComponent: () => import('./pages/appointment-form/appointment-form.component').then(c => c.AppointmentFormComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'appointments/:id',
    loadComponent: () => import('./pages/appointment-detail/appointment-detail.component').then(c => c.AppointmentDetailComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'soap-notes/:appointmentId',
    loadComponent: () => import('./pages/soap-note/soap-note.component').then(c => c.SoapNoteComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'prescriptions/new',
    loadComponent: () => import('./pages/prescription-form/prescription-form.component').then(c => c.PrescriptionFormComponent),
    canActivate: [AuthGuard]
  },
  {
    path: '**',
    redirectTo: '/dashboard'
  }
];
