import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Question {
  question: string;
  options: string[];
  reponse: string;
  type: 'texte' | 'image';
}

@Component({
  selector: 'app-game',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './game.html',
  styleUrls: ['./game.css']
})
export class GameComponent implements OnDestroy {
  questions: Question[] = [
    { 
      question: 'Quel est le plus grand océan du monde ?', 
      options: ['Pacifique', 'Atlantique', 'Indien', 'Arctique'], 
      reponse: 'Pacifique',
      type: 'texte'
    },
    { 
      question: 'Quelle est la capitale de l\'Algérie ?', 
      options: ['Alger', 'Tunis', 'Rabat', 'Le Caire'], 
      reponse: 'Alger',
      type: 'texte'
    },
    { 
      question: 'Quelle est la couleur du ciel par temps clair ?', 
      options: ['Bleu', 'Vert', 'Rouge', 'Jaune'], 
      reponse: 'Bleu',
      type: 'texte'
    },
    { 
      question: 'Combien de continents y a-t-il sur Terre ?', 
      options: ['5', '6', '7', '8'], 
      reponse: '7',
      type: 'texte'
    },
    { 
      question: 'Quel est le plus long fleuve du monde ?', 
      options: ['Nil', 'Amazon', 'Mississippi', 'Yangtsé'], 
      reponse: 'Nil',
      type: 'texte'
    }
  ];

  questionActuelle: number = 0;
  score: number = 0;
  reponseSelectionnee: string = '';
  reponseDonnee: boolean = false;
  bonneReponse: boolean = false;
  tempsRestant: number = 30;
  interval: any;

  constructor() {
    this.demarrerChronometre();
  }

  demarrerChronometre(): void {
    this.interval = setInterval(() => {
      this.tempsRestant--;
      if (this.tempsRestant <= 0) {
        this.tempsEcoule();
      }
    }, 1000);
  }

  selectionnerReponse(option: string): void {
    if (this.reponseDonnee) return;
    
    this.reponseSelectionnee = option;
    this.reponseDonnee = true;
    this.bonneReponse = (option === this.questions[this.questionActuelle].reponse);
    
    if (this.bonneReponse) {
      this.score += 10;
    } else {
      this.score = Math.max(0, this.score - 5);
    }
    
    clearInterval(this.interval);
  }

  questionSuivante(): void {
    this.questionActuelle++;
    this.reponseSelectionnee = '';
    this.reponseDonnee = false;
    this.bonneReponse = false;
    this.tempsRestant = 30;
    
    if (this.questionActuelle < this.questions.length) {
      this.demarrerChronometre();
    }
  }

  tempsEcoule(): void {
    if (!this.reponseDonnee) {
      this.reponseDonnee = true;
      this.score = Math.max(0, this.score - 2);
      clearInterval(this.interval);
    }
  }

  recommencer(): void {
    this.questionActuelle = 0;
    this.score = 0;
    this.reponseSelectionnee = '';
    this.reponseDonnee = false;
    this.bonneReponse = false;
    this.tempsRestant = 30;
    this.demarrerChronometre();
  }

  get nombreBonnesReponses(): number {
    return Math.max(0, Math.floor(this.score / 10));
  }

  get nombreMauvaisesReponses(): number {
    return Math.max(0, this.questionActuelle - this.nombreBonnesReponses);
  }

  getOptionLetter(index: number): string {
    return String.fromCharCode(65 + index); // A, B, C, D...
  }

  ngOnDestroy(): void {
    if (this.interval) {
      clearInterval(this.interval);
    }
  }
}