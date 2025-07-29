// src/app/services/patient.service.ts
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Patient {
  id: number;
  patient_name: string;
  abha_id: string;
  basid_detail_id: number;
  aadhar_no: string;
  gender: 'male' | 'female' | 'other';
  dob: string;
  marital_status: 'married' | 'unmarried';
  address: string;
  city: string;
  state: string;
  pincode: string;
  emergency_contact_name: string;
}

@Injectable({
  providedIn: 'root'
})
export class PatientService {
  private apiUrl = 'http://localhost:3000/api/patients'; // Replace with actual API URL

  constructor(private http: HttpClient) {}

  getPatients(): Observable<Patient[]> {
    return this.http.get<Patient[]>(this.apiUrl);
  }

  getPatientById(id: number): Observable<Patient> {
    return this.http.get<Patient>(`${this.apiUrl}/${id}`);
  }

  updatePatient(patient: Patient): Observable<any> {
    return this.http.post(`${this.apiUrl}/update`, patient);
  }

  createPatient(patient: Patient): Observable<any> {
    return this.http.post(`${this.apiUrl}/create`, patient);
  }
}
