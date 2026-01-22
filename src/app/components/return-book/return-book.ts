import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { BookService } from '../../services/book';

@Component({
  selector: 'app-return-book',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatIconModule
  ],
  templateUrl: './return-book.html',
  styleUrl: './return-book.css'
})
export class ReturnBookComponent {

  memberName = '';
  selectedBook = '';
  books: any[] = [];

  constructor(private bookService: BookService) {
    this.books = this.bookService.getBooks().filter(b => !b.available);
  }

  returnBook() {
    this.bookService.returnBook(this.selectedBook);
    alert(`"${this.selectedBook}" returned by ${this.memberName}`);

    this.memberName = '';
    this.selectedBook = '';
    this.books = this.bookService.getBooks().filter(b => !b.available);
  }
}
