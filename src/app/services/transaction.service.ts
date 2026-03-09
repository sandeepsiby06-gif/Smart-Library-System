import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Transaction } from '../models/book.model';

@Injectable({ providedIn: 'root' })
export class TransactionService {
  private transactions: Transaction[] = [];

  getTransactions(): Observable<Transaction[]> {
    return of(this.transactions).pipe(delay(300));
  }

  createTransaction(bookId: number, memberId: number): Observable<Transaction> {
    const transaction: Transaction = {
      id: this.transactions.length + 1,
      bookId,
      memberId,
      borrowDate: new Date(),
      dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      status: 'borrowed'
    };
    this.transactions.push(transaction);
    return of(transaction).pipe(delay(300));
  }

  returnTransaction(transactionId: number): Observable<Transaction> {
    const transaction = this.transactions.find(t => t.id === transactionId);
    if (transaction) {
      transaction.returnDate = new Date();
      transaction.status = 'returned';
    }
    return of(transaction!).pipe(delay(300));
  }
}
