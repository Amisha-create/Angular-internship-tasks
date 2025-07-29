import { Component } from '@angular/core';
import { AddPatientComponent } from './components/add-patient.component';
import { PatientTableComponent } from './components/patient-table.component';
import { MatToolbarModule } from '@angular/material/toolbar';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    // AddPatientComponent,
    PatientTableComponent,
    MatToolbarModule
  ],
  template: `
    <mat-toolbar color="primary">Patient Management</mat-toolbar>
    <!-- <app-add-patient></app-add-patient> -->
    <app-patient-table></app-patient-table>
  `,
  styles: [`
    mat-toolbar {
      margin-bottom: 20px;
    }
  `]
})
export class AppComponent {}
