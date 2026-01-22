import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  private books = [
    { id: 1, title: 'Clean Code', author: 'Robert Martin', available: true },
    { id: 2, title: 'Introduction to Algorithms', author: 'Cormen', available: true },
    { id: 3, title: 'Design Patterns', author: 'Erich Gamma', available: true },
    { id: 4, title: 'Refactoring', author: 'Martin Fowler', available: true },
    { id: 5, title: 'You Don’t Know JS', author: 'Kyle Simpson', available: true },
    { id: 6, title: 'The Pragmatic Programmer', author: 'Andrew Hunt', available: true }
  ];


  getBooks() {
    return this.books;
  }

  borrowBook(title: string) {
    const book = this.books.find(b => b.title === title);
    if (book) {
      book.available = false;
    }
  }
  returnBook(title: string) {
    const book = this.books.find(b => b.title === title);
    if (book) {
      book.available = true;
    }
  }

}
