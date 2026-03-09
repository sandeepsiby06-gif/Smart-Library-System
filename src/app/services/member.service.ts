import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Member } from '../models/book.model';

@Injectable({ providedIn: 'root' })
export class MemberService {
  private members: Member[] = [
    { id: 1, name: 'John Doe', email: 'john@example.com', phone: '123-456-7890', membershipDate: new Date('2023-01-15'), isActive: true },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '098-765-4321', membershipDate: new Date('2023-03-20'), isActive: true },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', phone: '555-123-4567', membershipDate: new Date('2023-06-10'), isActive: true },
    { id: 4, name: 'Alice Williams', email: 'alice@example.com', phone: '555-234-5678', membershipDate: new Date('2023-02-14'), isActive: true },
    { id: 5, name: 'Charlie Brown', email: 'charlie@example.com', phone: '555-345-6789', membershipDate: new Date('2023-04-22'), isActive: true },
    { id: 6, name: 'Diana Prince', email: 'diana@example.com', phone: '555-456-7890', membershipDate: new Date('2023-05-18'), isActive: true },
    { id: 7, name: 'Edward Norton', email: 'edward@example.com', phone: '555-567-8901', membershipDate: new Date('2023-07-09'), isActive: true },
    { id: 8, name: 'Fiona Green', email: 'fiona@example.com', phone: '555-678-9012', membershipDate: new Date('2023-08-25'), isActive: true },
    { id: 9, name: 'George Miller', email: 'george@example.com', phone: '555-789-0123', membershipDate: new Date('2023-09-30'), isActive: true },
    { id: 10, name: 'Hannah Lee', email: 'hannah@example.com', phone: '555-890-1234', membershipDate: new Date('2023-10-12'), isActive: true },
    { id: 11, name: 'Ian Cooper', email: 'ian@example.com', phone: '555-901-2345', membershipDate: new Date('2023-11-05'), isActive: true },
    { id: 12, name: 'Julia Roberts', email: 'julia@example.com', phone: '555-012-3456', membershipDate: new Date('2023-12-20'), isActive: true },
    { id: 13, name: 'Kevin Hart', email: 'kevin@example.com', phone: '555-123-4568', membershipDate: new Date('2024-01-08'), isActive: true },
    { id: 14, name: 'Laura Palmer', email: 'laura@example.com', phone: '555-234-5679', membershipDate: new Date('2024-02-14'), isActive: true },
    { id: 15, name: 'Michael Scott', email: 'michael@example.com', phone: '555-345-6780', membershipDate: new Date('2024-03-01'), isActive: true }
  ];

  getMembers(): Observable<Member[]> {
    return of(this.members).pipe(delay(300));
  }
}
