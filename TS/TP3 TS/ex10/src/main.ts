import { library } from './services/library';
import { ApiService } from './services/apiService';

const Library = new library();

ApiService.fetchLivres().then(livres => {
    livres.forEach(livre => Library.addLivre(livre));
    console.log("Livres ajoutés à la bibliothèque :", Library.listLivres());
});
