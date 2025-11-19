import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ItemPanier {
  nom: string;
  prix: number;
  quantite: number;
  image?: string;
}

@Component({
  selector: 'app-panier',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './panier.html',
  styleUrls: ['./panier.css']
})
export class PanierComponent {
  @Input() items: ItemPanier[] = [];
  @Output() suppressionItem = new EventEmitter<number>();
  @Output() modificationQuantite = new EventEmitter<{index: number, quantite: number}>();
  @Output() commandePassee = new EventEmitter<void>();

  get nombreTotalProduits(): number {
    return this.items.reduce((total, item) => total + item.quantite, 0);
  }

  get sousTotal(): number {
    return this.items.reduce((total, item) => total + (item.prix * item.quantite), 0);
  }

  get fraisLivraison(): number {
    return this.sousTotal > 100 ? 0 : 9.99;
  }

  get total(): number {
    return this.sousTotal + this.fraisLivraison;
  }

  supprimerItem(index: number): void {
    this.suppressionItem.emit(index);
  }

  augmenterQuantite(index: number): void {
    const nouvelleQuantite = this.items[index].quantite + 1;
    this.modificationQuantite.emit({ index, quantite: nouvelleQuantite });
  }

  diminuerQuantite(index: number): void {
    if (this.items[index].quantite > 1) {
      const nouvelleQuantite = this.items[index].quantite - 1;
      this.modificationQuantite.emit({ index, quantite: nouvelleQuantite });
    }
  }

  passerCommande(): void {
    if (this.items.length > 0) {
      this.commandePassee.emit();
      alert(`Commande passée avec succès !\nTotal: ${this.total.toFixed(2)}€`);
    }
  }

  viderPanier(): void {
    if (confirm('Êtes-vous sûr de vouloir vider votre panier ?')) {
      this.items.length = 0;
    }
  }

  get statutLivraison(): string {
    return this.fraisLivraison === 0 ? 'Livraison gratuite 🎉' : `Frais de livraison: ${this.fraisLivraison}€`;
  }

  get messageLivraisonGratuite(): string {
    const manquant = 100 - this.sousTotal;
    return manquant > 0 ? `Ajoutez ${manquant.toFixed(2)}€ pour la livraison gratuite !` : '';
  }
}