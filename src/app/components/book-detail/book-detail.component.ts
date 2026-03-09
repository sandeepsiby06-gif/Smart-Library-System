import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book.model';

@Component({
  selector: 'app-book-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, MatCardModule, MatButtonModule, MatIconModule, MatChipsModule],
  template: `
    <div class="page-container">
      @if (book) {
        <div class="detail-header">
          <button mat-icon-button (click)="goBack()" class="back-btn">
            <mat-icon>arrow_back</mat-icon>
          </button>
          <div class="header-content">
            <h1>{{ book.title }}</h1>
            <p>by {{ book.author }}</p>
          </div>
          <span class="status-badge" [class.available]="book.available" [class.borrowed]="!book.available">
            {{ book.available ? 'Available' : 'Borrowed' }}
          </span>
        </div>
        <div class="detail-grid">
          <div class="info-card">
            <h2>Book Information</h2>
            <div class="info-list">
              <div class="info-item">
                <mat-icon>tag</mat-icon>
                <div>
                  <span class="label">ISBN</span>
                  <span class="value">{{ book.isbn }}</span>
                </div>
              </div>
              <div class="info-item">
                <mat-icon>category</mat-icon>
                <div>
                  <span class="label">Genre</span>
                  <span class="value">{{ book.genre }}</span>
                </div>
              </div>
              <div class="info-item">
                <mat-icon>inventory</mat-icon>
                <div>
                  <span class="label">Availability</span>
                  <span class="value">{{ book.availableCopies }} of {{ book.totalCopies }} copies</span>
                </div>
              </div>
            </div>
          </div>
          <div class="desc-card">
            <h2>Description</h2>
            <p>{{ book.description }}</p>
            <div class="actions">
              @if (book.available) {
                <button mat-raised-button color="primary" [routerLink]="['/borrow']" class="action-btn">
                  <mat-icon>book</mat-icon>
                  <span>Borrow Book</span>
                </button>
              }
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .page-container { padding: 32px; max-width: 1000px; margin: 0 auto; }
    .detail-header { display: flex; align-items: center; gap: 20px; margin-bottom: 32px; }
    .back-btn { color: #6366f1; }
    .header-content { flex: 1; }
    .header-content h1 { font-size: 32px; font-weight: 600; color: #1e293b; margin: 0 0 8px 0; }
    :host-context(.dark-theme) .header-content h1 { color: #f1f5f9; }
    .header-content p { font-size: 16px; color: #64748b; margin: 0; }
    .status-badge { padding: 8px 16px; border-radius: 20px; font-size: 13px; font-weight: 600; }
    .status-badge.available { background: rgba(16, 185, 129, 0.1); color: #10b981; }
    .status-badge.borrowed { background: rgba(239, 68, 68, 0.1); color: #ef4444; }
    .detail-grid { display: grid; grid-template-columns: 1fr 1.5fr; gap: 24px; }
    .info-card, .desc-card { background: white; padding: 28px; border-radius: 16px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); border: 1px solid rgba(0,0,0,0.05); }
    :host-context(.dark-theme) .info-card, :host-context(.dark-theme) .desc-card { background: #1e293b; border-color: rgba(255,255,255,0.05); }
    h2 { font-size: 18px; font-weight: 600; color: #1e293b; margin: 0 0 24px 0; }
    :host-context(.dark-theme) h2 { color: #f1f5f9; }
    .info-list { display: flex; flex-direction: column; gap: 20px; }
    .info-item { display: flex; align-items: flex-start; gap: 16px; }
    .info-item mat-icon { color: #6366f1; font-size: 24px; width: 24px; height: 24px; }
    .info-item div { flex: 1; }
    .label { display: block; font-size: 13px; color: #64748b; margin-bottom: 4px; }
    .value { display: block; font-size: 15px; font-weight: 500; color: #1e293b; }
    :host-context(.dark-theme) .value { color: #f1f5f9; }
    .desc-card p { font-size: 15px; line-height: 1.7; color: #64748b; margin: 0 0 24px 0; }
    .actions { display: flex; gap: 12px; }
    .action-btn { display: flex; align-items: center; gap: 8px; height: 44px; padding: 0 24px; }
    @media (max-width: 768px) { .detail-grid { grid-template-columns: 1fr; } }
  `]
})
export class BookDetailComponent implements OnInit {
  book: Book | undefined;

  constructor(private route: ActivatedRoute, private router: Router, private bookService: BookService) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.bookService.getBookById(id).subscribe(book => this.book = book);
  }

  goBack() {
    this.router.navigate(['/books']);
  }
}
