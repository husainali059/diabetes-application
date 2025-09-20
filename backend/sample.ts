import { FormBuilder, FormGroup, Validators } from '@angular/forms';

export class PatientFormComponent {
  patientForm!: FormGroup;

  constructor(private fb: FormBuilder) {
    this.createForm();
  }

  createForm() {
    this.patientForm = this.fb.group({
      // Patient History
      history: [''],
      age: ['', [Validators.required, Validators.min(0), Validators.max(120)]],
      gender: [''],
      diabetesType: [''],
      hba1c: ['', [Validators.required, Validators.min(4), Validators.max(14)]],
      bloodGlucose: ['', [Validators.min(50), Validators.max(500)]],
      currentSymptoms: this.fb.array([]),
      familyHistory: [''],
      neuropathy: [''],
      nephropathy: [''],
      durationMonths: ['', [Validators.min(0)]],

      // Physical Exam
      vitals: this.fb.group({
        pulse: ['', [Validators.min(40), Validators.max(200)]],
        bloodPressure: this.fb.group({
          systolic: ['', [Validators.required, Validators.min(90), Validators.max(180)]],
          diastolic: ['', [Validators.required, Validators.min(60), Validators.max(120)]],
        }),
        heightCm: ['', [Validators.min(30), Validators.max(300)]],
        weightKg: ['', [Validators.min(2), Validators.max(500)]],
        bmi: ['']
      }),

      examinations: this.fb.group({
        eyeExamNotes: [''],
        footExamNotes: ['']
      })
    });
  }
}
