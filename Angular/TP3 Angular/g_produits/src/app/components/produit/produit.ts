import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-produit',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './produit.html',
  styleUrls: ['./produit.css']
})
export class ProduitComponent {
  @Input() nomProduit: string = 'Produit Par Défaut';
  @Input() prix: number = 299.99;
  @Input() description: string = 'Un produit de haute qualité avec toutes les fonctionnalités modernes.';
  @Input() imageUrl: string = 'https://via.placeholder.com/250x200/007bff/ffffff?text=Produit+Image';
  @Input() enStock: boolean = true;
  
  @Output() ajouterAuPanier = new EventEmitter<string>();
  @Output() changementStock = new EventEmitter<boolean>();

  quantite: number = 1;

  toggleStock(): void {
    this.enStock = !this.enStock;
    this.changementStock.emit(this.enStock);
  }

  ajouterProduit(): void {
    this.ajouterAuPanier.emit(this.nomProduit);
    this.afficherAlerte();
  }

  afficherAlerte(): void {
    alert(`Produit "${this.nomProduit}" ajouté au panier !`);
  }

  augmenterQuantite(): void {
    this.quantite++;
  }

  diminuerQuantite(): void {
    if (this.quantite > 1) {
      this.quantite--;
    }
  }

  get prixTotal(): number {
    return this.prix * this.quantite;
  }

  get classeStatut(): string {
    return this.enStock ? 'en-stock' : 'hors-stock';
  }

  get texteStatut(): string {
    return this.enStock ? '✓ Disponible' : '✗ Indisponible';
  }

  get couleurStatut(): string {
    return this.enStock ? '#28a745' : '#dc3545';
  }
}