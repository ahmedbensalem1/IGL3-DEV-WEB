import { Component, Input, Output, EventEmitter, OnChanges } from '@angular/core';
import { Book } from '../book';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './book-form.html',
  styleUrls: ['./book-form.css']
})
export class BookFormComponent implements OnChanges {
  @Input() bookToEdit: Book | null = null;
  @Input() categories: string[] = [];
  @Output() submitBook = new EventEmitter<Book>();
  @Output() cancelEdit = new EventEmitter<void>();

  book: Book = this.getEmptyBook();
  isEditMode = false;

  ngOnChanges(): void {
    if (this.bookToEdit) {
      this.book = { ...this.bookToEdit };
      this.isEditMode = true;
    } else {
      this.book = this.getEmptyBook();
      this.isEditMode = false;
    }
  }

  private getEmptyBook(): Book {
    return new Book(0, '', '', '', '', '', 'Roman', true, 0);
  }

  onSubmit(form: any): void {
  console.log('Form valid:', form.valid);
  console.log('Title valid:', this.isTitleValid());
  console.log('Release date valid:', this.isReleaseDateValid());
  console.log('Book data:', this.book);
  
  if (form.valid) {
    this.submitBook.emit(this.book);
    this.book = this.getEmptyBook();
    form.resetForm();
    this.isEditMode = false;
  }
}

  onCancel(): void {
    this.cancelEdit.emit();
    this.book = this.getEmptyBook();
    this.isEditMode = false;
  }

  isTitleValid(): boolean {
    if (!this.book.title || this.book.title.trim() === '') return false;
    return !/^\d+$/.test(this.book.title.trim());
  }

  isReleaseDateValid(): boolean {
    if (!this.book.releaseDate) return false;
    const year = new Date(this.book.releaseDate).getFullYear();
    return year > 1900;
  }

  getCurrentYear(): number {
    return new Date().getFullYear();
  }

  getReleaseYear(): number {
    return this.book.releaseDate ? new Date(this.book.releaseDate).getFullYear() : 0;
  }
}