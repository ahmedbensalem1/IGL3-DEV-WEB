import { Component, Input, Output, EventEmitter, OnInit, OnChanges } from '@angular/core';
import { Book } from '../book';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './book-list.html',
  styleUrls: ['./book-list.css']
})
export class BookListComponent implements OnChanges {
  @Input() books: Book[] = [];
  @Output() delete = new EventEmitter<number>();
  @Output() edit = new EventEmitter<Book>();

  ngOnChanges(): void {
    console.log('BookList - livres reçus:', this.books);
    if (this.books && this.books.length > 0) {
      console.log('Premier livre:', this.books[0]);
      console.log('Propriétés du premier livre:', {
        id: this.books[0].id,
        title: this.books[0].title,
        author: this.books[0].author,
        category: this.books[0].category,
        isAvailable: this.books[0].isAvailable
      });
    }
  }

  onDelete(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce livre ?')) {
      this.delete.emit(id);
    }
  }

  onEdit(book: Book): void {
    this.edit.emit(book);
  }

  getAvailabilityText(available: boolean): string {
    return available ? 'Disponible' : 'Non disponible';
  }

  getAvailabilityClass(available: boolean): string {
    return available ? 'available' : 'unavailable';
  }
}