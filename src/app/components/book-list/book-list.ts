import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { BookService } from '../../services/book';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatInputModule,
    MatFormFieldModule,
    MatIconModule
  ],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css'
})
export class BookListComponent {
  books: any[] = [];
  filteredBooks: any[] = [];
  searchText = '';

  constructor(private bookService: BookService) {
    this.books = this.bookService.getBooks();
    this.filteredBooks = this.books;
  }

  filterBooks() {
    const text = this.searchText.toLowerCase();

    this.filteredBooks = this.books.filter(book =>
      book.title.toLowerCase().includes(text) ||
      book.author.toLowerCase().includes(text)
    );
  }
}
