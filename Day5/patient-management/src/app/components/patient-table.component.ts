import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';

import { AddPatientComponent } from './add-patient.component';
import { PatientService, Patient } from '../services/patient.service';

@Component({
  selector: 'app-patient-table',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCheckboxModule,
    MatSortModule,
    MatButtonModule,
    MatPaginatorModule,
    AddPatientComponent
  ],
  templateUrl: './patient-table.component.html',
  styleUrls: ['./patient-table.component.css']
})
export class PatientTableComponent implements AfterViewInit {
  displayedColumns: string[] = ['name', 'email', 'mobile', 'city', 'gender', 'age', 'actions'];
  dataSource = new MatTableDataSource<Patient>();
 originalData: Patient[] = [
  { name: 'John Doe', age: 35, gender: 'male', email: 'john@gmail.com', mobile: '1234567890', city: 'Delhi' }
];


  filterValue = '';
  selectedCity = '';
  showAgeAbove30 = false;
  cities = ['Delhi', 'Mumbai', 'Pune', 'Bangalore'];

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  onAddPatient(patient: Patient): void {
    this.originalData.push(patient);
    this.applyFilters();
  }

  deletePatient(email: string): void {
    this.originalData = this.originalData.filter(p => p.email !== email);
    this.applyFilters();
  }

  applyFilters(): void {
    let filtered = [...this.originalData];

    if (this.filterValue) {
      const val = this.filterValue.toLowerCase();
      filtered = filtered.filter(p => p.name.toLowerCase().includes(val));
    }

    if (this.selectedCity) {
      filtered = filtered.filter(p => p.city === this.selectedCity);
    }

    if (this.showAgeAbove30) {
      filtered = filtered.filter(p => p.age > 30);
    }

    this.dataSource.data = filtered;

    // Reset paginator to first page
    if (this.paginator) {
      this.paginator.firstPage();
    }
  }
}
