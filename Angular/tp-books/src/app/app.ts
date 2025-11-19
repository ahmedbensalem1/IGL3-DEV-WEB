import { Component } from '@angular/core';
import { BookContainerComponent } from './book-container/book-container';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [BookContainerComponent],
  templateUrl: './app.html',
  styles: [`
    .app-container {
      padding: 20px;
      max-width: 1200px;
      margin: 0 auto;
    }
    h1 {
      color: #2c3e50;
      text-align: center;
      margin-bottom: 30px;
    }
  `]
})
export class AppComponent {
  title = 'tp-books';
}