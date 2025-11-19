import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-bienvenue',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bienvenue.html',
  styleUrls: ['./bienvenue.css']
})
export class BienvenueComponent {
  message: string = "Bienvenue sur notre site !";
  currentDate: Date = new Date();
}