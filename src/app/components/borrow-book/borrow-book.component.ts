import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { BookService } from '../../services/book.service';
import { MemberService } from '../../services/member.service';
import { TransactionService } from '../../services/transaction.service';
import { Book, Member } from '../../models/book.model';

@Component({
  selector: 'app-borrow-book',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatInputModule, MatSelectModule, MatButtonModule, MatCardModule, MatFormFieldModule, MatIconModule, MatDatepickerModule, MatNativeDateModule, MatSnackBarModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <h1>Borrow a Book</h1>
        <p>Issue a book to a library member</p>
      </div>
      <div class="form-card">
        <form [formGroup]="form" (ngSubmit)="borrow()">
          <mat-form-field appearance="outline">
            <mat-label>Select Member</mat-label>
            <mat-select formControlName="memberId" required>
              @for (m of members; track m.id) {
                <mat-option [value]="m.id">{{ m.name }} ({{ m.email }})</mat-option>
              }
            </mat-select>
            <mat-icon matPrefix>person</mat-icon>
          </mat-form-field>
          <mat-form-field appearance="outline">
            <mat-label>Select Book</mat-label>
            <mat-select formControlName="bookId" required>
              @for (b of books; track b.id) {
                <mat-option [value]="b.id">{{ b.title }} - {{ b.author }}</mat-option>
              }
            </mat-select>
            <mat-icon matPrefix>book</mat-icon>
          </mat-form-field>
          <div class="date-grid">
            <mat-form-field appearance="outline">
              <mat-label>Borrow Date</mat-label>
              <input matInput [matDatepicker]="p1" formControlName="borrowDate" required>
              <mat-datepicker-toggle matSuffix [for]="p1"></mat-datepicker-toggle>
              <mat-datepicker #p1></mat-datepicker>
              <mat-icon matPrefix>event</mat-icon>
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Due Date</mat-label>
              <input matInput [matDatepicker]="p2" formControlName="dueDate" required>
              <mat-datepicker-toggle matSuffix [for]="p2"></mat-datepicker-toggle>
              <mat-datepicker #p2></mat-datepicker>
              <mat-icon matPrefix>event_available</mat-icon>
            </mat-form-field>
          </div>
          <button mat-raised-button color="primary" type="submit" [disabled]="!form.valid" class="submit-btn">
            <mat-icon>book</mat-icon>
            <span>Borrow Book</span>
          </button>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .page-container { padding: 32px; max-width: 700px; margin: 0 auto; }
    .page-header { margin-bottom: 32px; }
    .page-header h1 { font-size: 32px; font-weight: 600; color: #1e293b; margin: 0 0 8px 0; }
    :host-context(.dark-theme) .page-header h1 { color: #f1f5f9; }
    .page-header p { font-size: 15px; color: #64748b; margin: 0; }
    .form-card { background: white; padding: 32px; border-radius: 16px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); border: 1px solid rgba(0,0,0,0.05); }
    :host-context(.dark-theme) .form-card { background: #1e293b; border-color: rgba(255,255,255,0.05); }
    form { display: flex; flex-direction: column; gap: 24px; }
    mat-form-field { width: 100%; }
    .date-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
    .submit-btn { height: 50px; display: flex; align-items: center; gap: 8px; justify-content: center; }
    @media (max-width: 640px) { .date-grid { grid-template-columns: 1fr; } }
  `]
})
export class BorrowBookComponent implements OnInit {
  form: FormGroup;
  books: Book[] = [];
  members: Member[] = [];

  constructor(private fb: FormBuilder, private bookService: BookService, private memberService: MemberService, private transactionService: TransactionService, private snackBar: MatSnackBar) {
    this.form = this.fb.group({
      memberId: ['', Validators.required],
      bookId: ['', Validators.required],
      borrowDate: [new Date(), Validators.required],
      dueDate: [new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), Validators.required]
    });
  }

  ngOnInit() {
    this.bookService.getBooks().subscribe(books => this.books = books.filter(b => b.available));
    this.memberService.getMembers().subscribe(members => this.members = members.filter(m => m.isActive));
  }

  borrow() {
    if (this.form.valid) {
      const { bookId, memberId } = this.form.value;
      this.bookService.borrowBook(bookId).subscribe(() => {
        this.transactionService.createTransaction(bookId, memberId).subscribe(() => {
          this.snackBar.open('Book borrowed successfully!', 'Close', { duration: 3000 });
          this.form.reset();
          this.ngOnInit();
        });
      });
    }
  }
}
