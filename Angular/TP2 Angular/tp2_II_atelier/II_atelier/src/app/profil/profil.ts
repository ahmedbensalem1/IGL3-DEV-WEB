import { Component } from '@angular/core';

@Component({
  selector: 'app-profil',
  templateUrl: './profil.html',
  styleUrls: ['./profil.css']
})
export class Profil {

  utilisateur = {
    prenom: "",
    age: 0
  };

}
