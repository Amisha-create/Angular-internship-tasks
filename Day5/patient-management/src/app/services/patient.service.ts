import { Injectable, signal } from '@angular/core';

export interface Patient {
  name: string;
  age: number;
  gender: string;
  mobile: string;
  email: string;
  city: string;
}

@Injectable({
  providedIn: 'root'
})
export class PatientService {
  private _patients = signal<Patient[]>([]);

  get patients() {
    return this._patients.asReadonly();
  }

  addPatient(patient: Patient) {
    this._patients.update(p => [...p, patient]);
  }

  deletePatient(email: string) {
    this._patients.update(p => p.filter(pat => pat.email !== email));
  }
}
