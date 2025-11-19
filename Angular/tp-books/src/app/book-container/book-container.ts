import { Component } from '@angular/core';
import { Book } from '../book';
import { BookFormComponent } from '../book-form/book-form';
import { BookListComponent } from '../book-list/book-list';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-book-container',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    BookFormComponent, 
    BookListComponent
  ],
  templateUrl: './book-container.html',
  styleUrls: ['./book-container.css']
})
export class BookContainerComponent {
  books: Book[] = [
  new Book(1, 'Le Petit Prince', 'Antoine de Saint-Exupéry', 'contact@editions.com', '12345678', '1943-04-06', 'Roman', true, 5),
  new Book(2, '1984', 'George Orwell', 'info@publisher.com', '87654321', '1949-06-08', 'Science', true, 3),
  new Book(3, 'Histoire de France', 'Jules Michelet', 'history@books.com', '11223344', '2020-01-01', 'Histoire', false, 0),
  new Book(4, 'Test Livre', 'Test Auteur', 'test@test.com', '11111111', '2023-01-01', 'Informatique', true, 10)
];

  categories: string[] = ['Roman', 'Science', 'Histoire', 'Informatique', 'Art', 'Autres'];
  searchTerm: string = '';
  selectedCategory: string = '';
  selectedAvailability: string = '';
  bookToEdit: Book | null = null;

  get filteredBooks(): Book[] {
    return this.books.filter(book => {
      const matchesSearch = book.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           book.author.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesCategory = !this.selectedCategory || book.category === this.selectedCategory;
      const matchesAvailability = !this.selectedAvailability || 
        (this.selectedAvailability === 'available' && book.isAvailable) ||
        (this.selectedAvailability === 'unavailable' && !book.isAvailable);
      
      return matchesSearch && matchesCategory && matchesAvailability;
    });
  }

  get totalBooks(): number {
    return this.books.length;
  }

  addBook(book: Book): void {
    const newId = this.books.length > 0 ? Math.max(...this.books.map(b => b.id)) + 1 : 1;
    book.id = newId;
    this.books.push(book);
    console.log('Livre ajouté:', book);
    console.log('Liste complète:', this.books);
  }

  updateBook(updatedBook: Book): void {
    const index = this.books.findIndex(book => book.id === updatedBook.id);
    if (index !== -1) {
      this.books[index] = updatedBook;
      console.log('Livre mis à jour:', updatedBook);
    }
    this.bookToEdit = null;
  }

  deleteBook(id: number): void {
    this.books = this.books.filter(book => book.id !== id);
    console.log('Livre supprimé, ID:', id);
  }

  editBook(book: Book): void {
    this.bookToEdit = { ...book };
    console.log('Édition du livre:', book);
  }

  onFormSubmit(book: Book): void {
    console.log('Soumission du formulaire:', book);
    if (this.bookToEdit) {
      this.updateBook(book);
    } else {
      this.addBook(book);
    }
  }

  cancelEdit(): void {
    this.bookToEdit = null;
  }
}