import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PatientFormValidatorDirective } from '../directives/patient-form-validator.directive';
import { PatientService, Patient } from '../services/patient.service';

@Component({
  selector: 'app-add-patient',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    PatientFormValidatorDirective
  ],
  templateUrl: './add-patient.component.html',
  styleUrls: ['./add-patient.component.css']
})
export class AddPatientComponent {
  @Output() patientAdded = new EventEmitter<Patient>();

  cities = ['Delhi', 'Mumbai', 'Pune', 'Bangalore'];
  form: any;

  constructor(private fb: FormBuilder, private patientService: PatientService) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3), Validators.pattern(/^[A-Za-z\s]*$/)]],
      email: ['', [Validators.required, Validators.email]],
      mobile: ['', [Validators.required]],
      city: [this.cities[0], Validators.required],
      gender: ['male'],
      age: [null, [Validators.required, Validators.min(0)]],
    });
  }


restrictName(event: Event) {
  const input = event.target as HTMLInputElement;
  const cleaned = input.value.replace(/[^A-Za-z\s]/g, '');
  this.form.get('name')?.setValue(cleaned, { emitEvent: false });
}


restrictEmail(event: Event) {
  const input = event.target as HTMLInputElement;
  const value = input.value;

  // If first character is not a letter, remove it
  if (value.length === 1 && !/^[A-Za-z]$/.test(value)) {
    input.value = '';
    this.form.get('email')?.setValue('', { emitEvent: false });
  }
}

  onSubmit() {
    if (this.form.valid) {
      const newPatient: Patient = this.form.value;
      this.patientService.addPatient(newPatient);
      this.patientAdded.emit(newPatient);
      this.form.reset({ gender: 'male', city: this.cities[0] });
    } else {
      this.form.markAllAsTouched();
    }
  }
}
