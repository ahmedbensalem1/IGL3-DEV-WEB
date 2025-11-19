import { Component } from '@angular/core';
import { UpperCasePipe, PercentPipe, DatePipe, CurrencyPipe } from '@angular/common';
import { Student } from './TypeStudent';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-etudiant',
  standalone: true,
  imports: [UpperCasePipe, PercentPipe, DatePipe, CurrencyPipe,FormsModule],
  templateUrl: './etudiant.html',
  styleUrl: './etudiant.css'
})
export class Etudiant {
   today = new Date();
  etudiant: Student = {
  id: 1,
  name: 'Ali',
  lastname: 'Ben Saleh',
  average: 15.6
};
};

