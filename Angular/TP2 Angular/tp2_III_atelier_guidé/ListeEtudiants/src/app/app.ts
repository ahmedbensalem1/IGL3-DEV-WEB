import { Component} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Etudiant } from './etudiant/etudiant';



@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Etudiant,],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
    title = 'MyClass Will be Angular Heroes';
    myname = 'Ahmed Ben Salem';
}