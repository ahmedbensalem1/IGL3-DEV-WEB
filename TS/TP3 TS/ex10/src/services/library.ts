import { livre } from '../models/livre';

export class library {
    private livres: livre[] = [];

    addLivre(livre: livre): void { this.livres.push(livre); }
    removeLivre(id: number): void { this.livres = this.livres.filter(l => l.id !== id); }
    findLivreById(id: number): livre | undefined { return this.livres.find(l => l.id === id); }
    borrowLivre(id: number): boolean {
        const livre = this.findLivreById(id);
        if (livre && livre.available) { livre.available = false; return true; }
        return false;
    }
    returnLivre(id: number): boolean {
        const livre = this.findLivreById(id);
        if (livre && !livre.available) { livre.available = true; return true; }
        return false;
    }
    listLivres(): livre[] { return this.livres; }
}
