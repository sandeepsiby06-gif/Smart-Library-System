import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Book } from '../models/book.model';

@Injectable({ providedIn: 'root' })
export class BookService {
  private books: Book[] = [
    { id: 1, title: 'Clean Code', author: 'Robert Martin', isbn: '978-0132350884', genre: 'Programming', publishedDate: new Date('2008-08-01'), available: true, description: 'A handbook of agile software craftsmanship', totalCopies: 3, availableCopies: 3 },
    { id: 2, title: 'Introduction to Algorithms', author: 'Thomas H. Cormen', isbn: '978-0262033848', genre: 'Computer Science', publishedDate: new Date('2009-07-31'), available: true, description: 'Comprehensive introduction to algorithms', totalCopies: 2, availableCopies: 2 },
    { id: 3, title: 'Design Patterns', author: 'Erich Gamma', isbn: '978-0201633612', genre: 'Software Engineering', publishedDate: new Date('1994-10-31'), available: true, description: 'Elements of reusable object-oriented software', totalCopies: 4, availableCopies: 4 },
    { id: 4, title: 'Refactoring', author: 'Martin Fowler', isbn: '978-0134757599', genre: 'Programming', publishedDate: new Date('2018-11-20'), available: true, description: 'Improving the design of existing code', totalCopies: 2, availableCopies: 2 },
    { id: 5, title: 'You Don\'t Know JS', author: 'Kyle Simpson', isbn: '978-1491904244', genre: 'JavaScript', publishedDate: new Date('2015-04-27'), available: true, description: 'Deep dive into JavaScript', totalCopies: 5, availableCopies: 5 },
    { id: 6, title: 'The Pragmatic Programmer', author: 'Andrew Hunt', isbn: '978-0135957059', genre: 'Programming', publishedDate: new Date('2019-09-13'), available: true, description: 'Your journey to mastery', totalCopies: 3, availableCopies: 3 },
    { id: 7, title: 'JavaScript: The Good Parts', author: 'Douglas Crockford', isbn: '978-0596517748', genre: 'JavaScript', publishedDate: new Date('2008-05-08'), available: true, description: 'Unearthing the excellence in JavaScript', totalCopies: 4, availableCopies: 4 },
    { id: 8, title: 'Code Complete', author: 'Steve McConnell', isbn: '978-0735619678', genre: 'Software Engineering', publishedDate: new Date('2004-06-09'), available: true, description: 'A practical handbook of software construction', totalCopies: 3, availableCopies: 3 },
    { id: 9, title: 'The Mythical Man-Month', author: 'Frederick Brooks', isbn: '978-0201835953', genre: 'Software Engineering', publishedDate: new Date('1995-08-12'), available: true, description: 'Essays on software engineering', totalCopies: 2, availableCopies: 2 },
    { id: 10, title: 'Head First Design Patterns', author: 'Eric Freeman', isbn: '978-0596007126', genre: 'Programming', publishedDate: new Date('2004-10-25'), available: true, description: 'A brain-friendly guide', totalCopies: 5, availableCopies: 5 },
    { id: 11, title: 'Eloquent JavaScript', author: 'Marijn Haverbeke', isbn: '978-1593279509', genre: 'JavaScript', publishedDate: new Date('2018-12-04'), available: true, description: 'A modern introduction to programming', totalCopies: 4, availableCopies: 4 },
    { id: 12, title: 'Python Crash Course', author: 'Eric Matthes', isbn: '978-1593279288', genre: 'Programming', publishedDate: new Date('2019-05-03'), available: true, description: 'A hands-on, project-based introduction', totalCopies: 6, availableCopies: 6 },
    { id: 13, title: 'Cracking the Coding Interview', author: 'Gayle McDowell', isbn: '978-0984782857', genre: 'Computer Science', publishedDate: new Date('2015-07-01'), available: true, description: '189 programming questions and solutions', totalCopies: 8, availableCopies: 8 },
    { id: 14, title: 'Effective Java', author: 'Joshua Bloch', isbn: '978-0134685991', genre: 'Programming', publishedDate: new Date('2017-12-27'), available: true, description: 'Best practices for Java platform', totalCopies: 3, availableCopies: 3 },
    { id: 15, title: 'The Art of Computer Programming', author: 'Donald Knuth', isbn: '978-0201896831', genre: 'Computer Science', publishedDate: new Date('1997-11-17'), available: true, description: 'Fundamental algorithms', totalCopies: 2, availableCopies: 2 },
    { id: 16, title: 'Structure and Interpretation', author: 'Harold Abelson', isbn: '978-0262510871', genre: 'Computer Science', publishedDate: new Date('1996-07-25'), available: true, description: 'Computer programs classic', totalCopies: 2, availableCopies: 2 },
    { id: 17, title: 'Working Effectively with Legacy Code', author: 'Michael Feathers', isbn: '978-0131177055', genre: 'Software Engineering', publishedDate: new Date('2004-09-22'), available: true, description: 'Strategies for working with large codebases', totalCopies: 3, availableCopies: 3 },
    { id: 18, title: 'Domain-Driven Design', author: 'Eric Evans', isbn: '978-0321125217', genre: 'Software Engineering', publishedDate: new Date('2003-08-30'), available: true, description: 'Tackling complexity in software', totalCopies: 2, availableCopies: 2 },
    { id: 19, title: 'Continuous Delivery', author: 'Jez Humble', isbn: '978-0321601919', genre: 'Software Engineering', publishedDate: new Date('2010-07-27'), available: true, description: 'Reliable software releases', totalCopies: 3, availableCopies: 3 },
    { id: 20, title: 'The Clean Coder', author: 'Robert Martin', isbn: '978-0137081073', genre: 'Programming', publishedDate: new Date('2011-05-23'), available: true, description: 'A code of conduct for professional programmers', totalCopies: 4, availableCopies: 4 }
  ];

  getBooks(): Observable<Book[]> {
    return of(this.books).pipe(delay(300));
  }

  getBookById(id: number): Observable<Book | undefined> {
    return of(this.books.find(b => b.id === id)).pipe(delay(200));
  }

  addBook(book: Book): Observable<Book> {
    book.id = Math.max(...this.books.map(b => b.id), 0) + 1;
    this.books.push(book);
    return of(book).pipe(delay(300));
  }

  deleteBook(id: number): Observable<void> {
    this.books = this.books.filter(b => b.id !== id);
    return of(void 0).pipe(delay(300));
  }

  borrowBook(bookId: number): Observable<Book> {
    const book = this.books.find(b => b.id === bookId);
    if (book && book.availableCopies > 0) {
      book.availableCopies--;
      book.available = book.availableCopies > 0;
    }
    return of(book!).pipe(delay(300));
  }

  returnBook(bookId: number): Observable<Book> {
    const book = this.books.find(b => b.id === bookId);
    if (book) {
      book.availableCopies++;
      book.available = true;
    }
    return of(book!).pipe(delay(300));
  }
}
