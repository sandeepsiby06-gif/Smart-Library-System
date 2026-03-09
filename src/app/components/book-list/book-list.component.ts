import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book.model';
import { FilterBooksPipe } from '../../pipes/filter-books.pipe';
import { AddBookDialogComponent } from '../add-book-dialog/add-book-dialog.component';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, MatTableModule, MatCardModule, MatInputModule, MatFormFieldModule, MatIconModule, MatButtonModule, MatChipsModule, MatDialogModule, MatSnackBarModule, MatSelectModule, FilterBooksPipe],
  template: `
    <div class="page-container">
      <div class="page-header">
        <div>
          <h1>Book Collection</h1>
          <p>Browse and manage your library books</p>
        </div>
        <button mat-raised-button color="primary" (click)="openDialog()" class="add-btn">
          <mat-icon>add</mat-icon>
          <span>Add Book</span>
        </button>
      </div>
      <div class="search-card">
        <div class="search-grid">
          <mat-form-field appearance="outline" class="search-field">
            <mat-label>Search books</mat-label>
            <input matInput [(ngModel)]="searchText" placeholder="Search by title, author...">
            <mat-icon matPrefix>search</mat-icon>
          </mat-form-field>
          <mat-form-field appearance="outline">
            <mat-label>Filter by</mat-label>
            <mat-select [(ngModel)]="filterBy">
              <mat-option value="all">All Books</mat-option>
              <mat-option value="available">Available Only</mat-option>
            </mat-select>
            <mat-icon matPrefix>filter_list</mat-icon>
          </mat-form-field>
        </div>
      </div>
      <div class="table-card">
        <table mat-table [dataSource]="books | filterBooks:searchText:filterBy" class="books-table">
          <ng-container matColumnDef="title">
            <th mat-header-cell *matHeaderCellDef>Title</th>
            <td mat-cell *matCellDef="let book" class="title-cell">{{ book.title }}</td>
          </ng-container>
          <ng-container matColumnDef="author">
            <th mat-header-cell *matHeaderCellDef>Author</th>
            <td mat-cell *matCellDef="let book">{{ book.author }}</td>
          </ng-container>
          <ng-container matColumnDef="genre">
            <th mat-header-cell *matHeaderCellDef>Genre</th>
            <td mat-cell *matCellDef="let book">
              <span class="genre-badge">{{ book.genre }}</span>
            </td>
          </ng-container>
          <ng-container matColumnDef="status">
            <th mat-header-cell *matHeaderCellDef>Status</th>
            <td mat-cell *matCellDef="let book">
              <span class="status-badge" [class.available]="book.available" [class.borrowed]="!book.available">
                {{ book.available ? 'Available' : 'Borrowed' }}
              </span>
            </td>
          </ng-container>
          <ng-container matColumnDef="actions">
            <th mat-header-cell *matHeaderCellDef>Actions</th>
            <td mat-cell *matCellDef="let book">
              <button mat-icon-button [routerLink]="['/books', book.id]" class="action-btn view">
                <mat-icon>visibility</mat-icon>
              </button>
              <button mat-icon-button (click)="deleteBook(book.id)" class="action-btn delete">
                <mat-icon>delete</mat-icon>
              </button>
            </td>
          </ng-container>
          <tr mat-header-row *matHeaderRowDef="cols"></tr>
          <tr mat-row *matRowDef="let row; columns: cols;" class="table-row"></tr>
        </table>
      </div>
    </div>
  `,
})
export class BookListComponent implements OnInit {
  books: Book[] = [];
  searchText = '';
  filterBy = 'all';
  cols = ['title', 'author', 'genre', 'status', 'actions'];

  styles = [`
    .page-container {
      padding: 32px;
      max-width: 1400px;
      margin: 0 auto;
    }
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 32px;
    }
    .page-header h1 {
      font-size: 32px;
      font-weight: 600;
      color: #1e293b;
      margin: 0 0 8px 0;
      letter-spacing: -0.5px;
    }
    :host-context(.dark-theme) .page-header h1 {
      color: #f1f5f9;
    }
    .page-header p {
      color: #64748b;
      font-size: 15px;
      margin: 0;
    }
    .add-btn {
      display: flex;
      align-items: center;
      gap: 8px;
      height: 44px;
      padding: 0 24px;
    }
    .search-card {
      background: white;
      padding: 24px;
      border-radius: 16px;
      margin-bottom: 24px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.05);
      border: 1px solid rgba(0,0,0,0.05);
    }
    :host-context(.dark-theme) .search-card {
      background: #1e293b;
      border-color: rgba(255,255,255,0.05);
    }
    .search-grid {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 20px;
    }
    .table-card {
      background: white;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 1px 3px rgba(0,0,0,0.05);
      border: 1px solid rgba(0,0,0,0.05);
    }
    :host-context(.dark-theme) .table-card {
      background: #1e293b;
      border-color: rgba(255,255,255,0.05);
    }
    .books-table {
      width: 100%;
    }
    .title-cell {
      font-weight: 500;
      color: #1e293b;
    }
    :host-context(.dark-theme) .title-cell {
      color: #f1f5f9;
    }
    .genre-badge {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 12px;
      background: rgba(99, 102, 241, 0.1);
      color: #6366f1;
      font-size: 13px;
      font-weight: 500;
    }
    .status-badge {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 13px;
      font-weight: 500;
    }
    .status-badge.available {
      background: rgba(16, 185, 129, 0.1);
      color: #10b981;
    }
    .status-badge.borrowed {
      background: rgba(239, 68, 68, 0.1);
      color: #ef4444;
    }
    .action-btn {
      transition: all 0.2s ease;
    }
    .action-btn.view {
      color: #6366f1;
    }
    .action-btn.view:hover {
      background: rgba(99, 102, 241, 0.1);
    }
    .action-btn.delete {
      color: #ef4444;
    }
    .action-btn.delete:hover {
      background: rgba(239, 68, 68, 0.1);
    }
    .table-row {
      transition: all 0.2s ease;
    }
    .table-row:hover {
      background: rgba(99, 102, 241, 0.03);
    }
    @media (max-width: 768px) {
      .page-container {
        padding: 20px;
      }
      .page-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 16px;
      }
      .search-grid {
        grid-template-columns: 1fr;
      }
    }
  `];

  constructor(private bookService: BookService, private dialog: MatDialog, private snackBar: MatSnackBar) {}

  ngOnInit() {
    this.loadBooks();
  }

  loadBooks() {
    this.bookService.getBooks().subscribe(books => this.books = books);
  }

  openDialog() {
    const ref = this.dialog.open(AddBookDialogComponent, { width: '600px' });
    ref.afterClosed().subscribe(result => {
      if (result) {
        this.bookService.addBook(result).subscribe(() => {
          this.loadBooks();
          this.snackBar.open('Book added!', 'Close', { duration: 3000 });
        });
      }
    });
  }

  deleteBook(id: number) {
    if (confirm('Delete this book?')) {
      this.bookService.deleteBook(id).subscribe(() => {
        this.loadBooks();
        this.snackBar.open('Book deleted!', 'Close', { duration: 3000 });
      });
    }
  }
}
