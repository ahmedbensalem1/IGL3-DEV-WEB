import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AdresseComponent } from './adresse/adresse';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
@NgModule({
  declarations: [
    AppComponent,
    AdresseComponent
  ],
  imports: [BrowserModule],
  bootstrap: [AppComponent]
})
export class App {
  protected readonly title = signal('tp2');
}


