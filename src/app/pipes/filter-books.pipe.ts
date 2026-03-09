import { Pipe, PipeTransform } from '@angular/core';
import { Book } from '../models/book.model';

@Pipe({ name: 'filterBooks', standalone: true })
export class FilterBooksPipe implements PipeTransform {
  transform(books: Book[], searchText: string, filterBy: string = 'all'): Book[] {
    if (!books) return [];
    if (!searchText && filterBy === 'all') return books;
    const search = searchText?.toLowerCase() || '';
    return books.filter(book => {
      const match = book.title.toLowerCase().includes(search) || book.author.toLowerCase().includes(search);
      if (filterBy === 'available') return match && book.available;
      return match;
    });
  }
}
