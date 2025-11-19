import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BienvenueComponent } from './components/bienvenue/bienvenue';
import { ProduitComponent } from './components/produit/produit';
import { UtilisateurComponent } from './components/utilisateur/utilisateur';
import { PanierComponent } from './components/panier/panier';
import { GameComponent } from './components/game/game';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    BienvenueComponent,
    ProduitComponent,
    UtilisateurComponent,
    PanierComponent,
    GameComponent
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'GESTION DE PRODUITS';
  panierItems: any[] = [];

  gererAjoutAuPanier(nomProduit: string): void {
    this.panierItems.push({
      nom: nomProduit,
      prix: 299.99,
      quantite: 1
    });
    console.log(`${nomProduit} ajouté au panier.`);
  }
}