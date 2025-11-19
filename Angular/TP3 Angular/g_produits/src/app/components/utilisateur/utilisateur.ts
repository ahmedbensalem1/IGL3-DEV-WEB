import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-utilisateur',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './utilisateur.html',
  styleUrls: ['./utilisateur.css']
})
export class UtilisateurComponent {
  nom: string = '';
  email: string = '';
  age: number | null = null;
  ville: string = '';
  accepteConditions: boolean = false;

  get nomEnMajuscules(): string {
    return this.nom.toUpperCase();
  }

  get nomEnMinuscules(): string {
    return this.nom.toLowerCase();
  }

  get nombreCaracteres(): number {
    return this.nom.length;
  }

  get formulaireValide(): boolean {
    return this.nom.length >= 2 && 
           this.email.includes('@') && 
           this.age !== null && 
           this.age >= 0 && 
           this.ville.length >= 2 &&
           this.accepteConditions;
  }

  reinitialiserFormulaire(): void {
    this.nom = '';
    this.email = '';
    this.age = null;
    this.ville = '';
    this.accepteConditions = false;
  }

  soumettreFormulaire(): void {
    if (this.formulaireValide) {
      alert(`Formulaire soumis avec succès!\n\nNom: ${this.nom}\nEmail: ${this.email}\nÂge: ${this.age}\nVille: ${this.ville}`);
    }
  }
}