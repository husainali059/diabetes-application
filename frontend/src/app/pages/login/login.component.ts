import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  showDoctorLogin = false;
  isSignup = false;
  isLoading = false;
  error = '';
  doctorForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) {
    this.doctorForm = this.fb.group({
      name: [''],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.updateValidators();
  }

  updateValidators() {
    if (this.isSignup) {
      this.doctorForm.get('name')?.setValidators(Validators.required);
    } else {
      this.doctorForm.get('name')?.clearValidators();
    }
    this.doctorForm.get('name')?.updateValueAndValidity();
  }

  ngDoCheck() {
    this.updateValidators();
  }

  onSubmit() {
    if (this.doctorForm.valid) {
      this.isLoading = true;
      this.error = '';
      
      if (this.isSignup) {
        const formData = this.doctorForm.value;
        const signupData = {
          firstName: formData.name.split(' ')[0] || formData.name,
          lastName: formData.name.split(' ').slice(1).join(' ') || '',
          fullName: formData.name,
          email: formData.email,
          password: formData.password,
          phoneNumber: '+1234567890', // Default phone number
          specialization: 'General Medicine', // Default specialization
          gender: 'Not specified'
        };
        
        this.authService.signup(signupData).subscribe({
          next: () => {
            this.isLoading = false;
            this.router.navigate(['/dashboard']);
          },
          error: (err: any) => {
            this.isLoading = false;
            this.error = err.error?.message || 'Signup failed. Please try again.';
          }
        });
      } else {
        const { email, password } = this.doctorForm.value;
        this.authService.login(email, password).subscribe({
          next: () => {
            this.isLoading = false;
            this.router.navigate(['/dashboard']);
          },
          error: (err: any) => {
            this.isLoading = false;
            this.error = err.error?.message || 'Login failed. Please check your credentials.';
          }
        });
      }
    } else {
      this.markFormGroupTouched();
    }
  }

  private markFormGroupTouched() {
    Object.keys(this.doctorForm.controls).forEach(key => {
      const control = this.doctorForm.get(key);
      control?.markAsTouched();
    });
  }
}
