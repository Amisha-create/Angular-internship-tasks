// src/app/patient-form/patient-form.component.ts

import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { PatientService, Patient } from '../services/patient.service';

@Component({
  selector: 'app-patient-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './patient-form.component.html',
  styleUrls: ['./patient-form.component.css']
})
export class PatientFormComponent implements OnInit {
  patientForm!: FormGroup;

  constructor(private fb: FormBuilder, private patientService: PatientService) {}

  ngOnInit(): void {
    this.patientForm = this.fb.group({
      patient_name: [''],
      abha_id: [''],
      aadhar_no: [''],
      gender: [''],
      dob: [''],
      marital_status: [''],
      address: [''],
      city: [''],
      state: [''],
      pincode: [''],
      emergency_contact_name: ['']
    });
  }

  // 🟦 Fetch and set form data
  fetchPatientFromApi() {
    const patientId = 1; // or dynamic input
    this.patientService.getPatientById(patientId).subscribe((res: Patient) => {
      this.patientForm.patchValue(res);
    });
  }

  // 🟨 Submit/Save
  onSubmit() {
    const data = this.patientForm.value;
    this.patientService.updatePatient(data).subscribe((res) => {
      alert('Patient updated successfully!');
    });
  }
}
