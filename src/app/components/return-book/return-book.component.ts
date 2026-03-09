import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { TransactionService } from '../../services/transaction.service';
import { BookService } from '../../services/book.service';
import { Transaction } from '../../models/book.model';
import { HighlightOverdueDirective } from '../../directives/highlight-overdue.directive';

@Component({
  selector: 'app-return-book',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatCardModule, MatIconModule, MatSnackBarModule, HighlightOverdueDirective],
  template: `
    <div class="page-container">
      <div class="page-header">
        <h1>Return Books</h1>
        <p>Process book returns and manage active loans</p>
      </div>
      <div class="table-card">
        <table mat-table [dataSource]="transactions" class="return-table">
          <ng-container matColumnDef="bookId">
            <th mat-header-cell *matHeaderCellDef>Book ID</th>
            <td mat-cell *matCellDef="let t">{{ t.bookId }}</td>
          </ng-container>
          <ng-container matColumnDef="memberId">
            <th mat-header-cell *matHeaderCellDef>Member ID</th>
            <td mat-cell *matCellDef="let t">{{ t.memberId }}</td>
          </ng-container>
          <ng-container matColumnDef="borrowDate">
            <th mat-header-cell *matHeaderCellDef>Borrow Date</th>
            <td mat-cell *matCellDef="let t">{{ t.borrowDate | date:'MMM d, y' }}</td>
          </ng-container>
          <ng-container matColumnDef="dueDate">
            <th mat-header-cell *matHeaderCellDef>Due Date</th>
            <td mat-cell *matCellDef="let t" [appHighlightOverdue]="t.dueDate">{{ t.dueDate | date:'MMM d, y' }}</td>
          </ng-container>
          <ng-container matColumnDef="actions">
            <th mat-header-cell *matHeaderCellDef>Actions</th>
            <td mat-cell *matCellDef="let t">
              <button mat-raised-button color="primary" (click)="returnBook(t.id, t.bookId)" class="return-btn">
                <mat-icon>assignment_return</mat-icon>
                <span>Return</span>
              </button>
            </td>
          </ng-container>
          <tr mat-header-row *matHeaderRowDef="cols"></tr>
          <tr mat-row *matRowDef="let row; columns: cols;" class="table-row"></tr>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .page-container { padding: 32px; max-width: 1200px; margin: 0 auto; }
    .page-header { margin-bottom: 32px; }
    .page-header h1 { font-size: 32px; font-weight: 600; color: #1e293b; margin: 0 0 8px 0; }
    :host-context(.dark-theme) .page-header h1 { color: #f1f5f9; }
    .page-header p { font-size: 15px; color: #64748b; margin: 0; }
    .table-card { background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.05); border: 1px solid rgba(0,0,0,0.05); }
    :host-context(.dark-theme) .table-card { background: #1e293b; border-color: rgba(255,255,255,0.05); }
    .return-table { width: 100%; }
    .return-btn { display: flex; align-items: center; gap: 6px; height: 36px; padding: 0 16px; }
    .table-row { transition: all 0.2s ease; }
    .table-row:hover { background: rgba(99, 102, 241, 0.03); }
  `]
})
export class ReturnBookComponent implements OnInit {
  transactions: Transaction[] = [];
  cols = ['bookId', 'memberId', 'borrowDate', 'dueDate', 'actions'];

  constructor(private transactionService: TransactionService, private bookService: BookService, private snackBar: MatSnackBar) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.transactionService.getTransactions().subscribe((t: Transaction[]) => {
      this.transactions = t.filter((x: Transaction) => x.status === 'borrowed');
    });
  }

  returnBook(transactionId: number, bookId: number) {
    this.transactionService.returnTransaction(transactionId).subscribe(() => {
      this.bookService.returnBook(bookId).subscribe(() => {
        this.snackBar.open('Book returned successfully!', 'Close', { duration: 3000 });
        this.load();
      });
    });
  }
}
