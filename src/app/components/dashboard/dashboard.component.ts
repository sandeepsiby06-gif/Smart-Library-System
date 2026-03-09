import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { BookService } from '../../services/book.service';
import { MemberService } from '../../services/member.service';
import { TransactionService } from '../../services/transaction.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, MatCardModule, MatIconModule],
  template: `
    <div class="dashboard-container">
      <div class="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's your library overview</p>
        </div>
      </div>
      
      <div class="stats-grid">
        <div class="stat-card books">
          <div class="stat-content">
            <div class="stat-label">Total Books</div>
            <div class="stat-value">{{ totalBooks }}</div>
            <div class="stat-change positive">+12% from last month</div>
          </div>
          <div class="stat-icon">
            <mat-icon>library_books</mat-icon>
          </div>
        </div>
        <div class="stat-card members">
          <div class="stat-content">
            <div class="stat-label">Active Members</div>
            <div class="stat-value">{{ totalMembers }}</div>
            <div class="stat-change positive">+8% from last month</div>
          </div>
          <div class="stat-icon">
            <mat-icon>people</mat-icon>
          </div>
        </div>
        <div class="stat-card loans">
          <div class="stat-content">
            <div class="stat-label">Active Loans</div>
            <div class="stat-value">{{ activeTransactions }}</div>
            <div class="stat-change negative">-3% from last month</div>
          </div>
          <div class="stat-icon">
            <mat-icon>swap_horiz</mat-icon>
          </div>
        </div>
        <div class="stat-card available">
          <div class="stat-content">
            <div class="stat-label">Available Books</div>
            <div class="stat-value">{{ availableBooks }}</div>
            <div class="stat-change positive">+5% from last month</div>
          </div>
          <div class="stat-icon">
            <mat-icon>check_circle</mat-icon>
          </div>
        </div>
      </div>

      <div class="content-grid">
        <div class="chart-card">
          <div class="card-header">
            <h3>Borrowing Trends</h3>
            <span class="period">Last 7 days</span>
          </div>
          <div class="chart-placeholder">
            <div class="bar" style="height: 60%"><span>Mon</span></div>
            <div class="bar" style="height: 80%"><span>Tue</span></div>
            <div class="bar" style="height: 45%"><span>Wed</span></div>
            <div class="bar" style="height: 90%"><span>Thu</span></div>
            <div class="bar" style="height: 70%"><span>Fri</span></div>
            <div class="bar" style="height: 35%"><span>Sat</span></div>
            <div class="bar" style="height: 50%"><span>Sun</span></div>
          </div>
        </div>

        <div class="activity-card">
          <div class="card-header">
            <h3>Recent Activity</h3>
            <button mat-button class="view-all">View All</button>
          </div>
          <div class="activity-list">
            <div class="activity-item">
              <div class="activity-icon borrowed">
                <mat-icon>book</mat-icon>
              </div>
              <div class="activity-details">
                <div class="activity-title">Book Borrowed</div>
                <div class="activity-desc">Clean Code by Robert Martin</div>
              </div>
              <div class="activity-time">2h ago</div>
            </div>
            <div class="activity-item">
              <div class="activity-icon returned">
                <mat-icon>assignment_return</mat-icon>
              </div>
              <div class="activity-details">
                <div class="activity-title">Book Returned</div>
                <div class="activity-desc">JavaScript: The Good Parts</div>
              </div>
              <div class="activity-time">5h ago</div>
            </div>
            <div class="activity-item">
              <div class="activity-icon member">
                <mat-icon>person_add</mat-icon>
              </div>
              <div class="activity-details">
                <div class="activity-title">New Member</div>
                <div class="activity-desc">Sarah Johnson joined</div>
              </div>
              <div class="activity-time">1d ago</div>
            </div>
            <div class="activity-item">
              <div class="activity-icon borrowed">
                <mat-icon>book</mat-icon>
              </div>
              <div class="activity-details">
                <div class="activity-title">Book Borrowed</div>
                <div class="activity-desc">Design Patterns by Gang of Four</div>
              </div>
              <div class="activity-time">2d ago</div>
            </div>
          </div>
        </div>
      </div>

      <div class="actions-section">
        <h2>Quick Actions</h2>
        <div class="actions-grid">
          <div class="action-card" routerLink="/books">
            <div class="action-icon books-icon">
              <mat-icon>library_books</mat-icon>
            </div>
            <h3>Browse Books</h3>
            <p>View and manage collection</p>
          </div>
          <div class="action-card" routerLink="/borrow">
            <div class="action-icon borrow-icon">
              <mat-icon>book</mat-icon>
            </div>
            <h3>Borrow Book</h3>
            <p>Issue books to members</p>
          </div>
          <div class="action-card" routerLink="/return">
            <div class="action-icon return-icon">
              <mat-icon>assignment_return</mat-icon>
            </div>
            <h3>Return Book</h3>
            <p>Process returns</p>
          </div>
          <div class="action-card" routerLink="/members">
            <div class="action-icon members-icon">
              <mat-icon>people</mat-icon>
            </div>
            <h3>View Members</h3>
            <p>Manage member accounts</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      padding: 32px;
      max-width: 1400px;
      margin: 0 auto;
    }
    .page-header h1 {
      font-size: 32px;
      font-weight: 600;
      color: #1e293b;
      margin: 0 0 8px 0;
    }
    :host-context(.dark-theme) .page-header h1 {
      color: #f1f5f9;
    }
    .page-header p {
      color: #64748b;
      font-size: 15px;
      margin: 0 0 32px 0;
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 20px;
      margin-bottom: 32px;
    }
    .stat-card {
      background: white;
      padding: 24px;
      border-radius: 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: 0 1px 3px rgba(0,0,0,0.05);
      border: 1px solid rgba(0,0,0,0.05);
      transition: all 0.3s ease;
    }
    :host-context(.dark-theme) .stat-card {
      background: #1e293b;
      border-color: rgba(255,255,255,0.05);
    }
    .stat-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    }
    .stat-content {
      flex: 1;
    }
    .stat-label {
      font-size: 13px;
      color: #64748b;
      font-weight: 500;
      margin-bottom: 8px;
    }
    .stat-value {
      font-size: 32px;
      font-weight: 700;
      color: #1e293b;
      margin-bottom: 8px;
    }
    :host-context(.dark-theme) .stat-value {
      color: #f1f5f9;
    }
    .stat-change {
      font-size: 12px;
      font-weight: 500;
    }
    .stat-change.positive {
      color: #10b981;
    }
    .stat-change.negative {
      color: #ef4444;
    }
    .stat-icon {
      width: 56px;
      height: 56px;
      border-radius: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
    }
    .stat-icon mat-icon {
      font-size: 28px;
      width: 28px;
      height: 28px;
      color: white;
    }
    .content-grid {
      display: grid;
      grid-template-columns: 1.5fr 1fr;
      gap: 20px;
      margin-bottom: 32px;
    }
    .chart-card, .activity-card {
      background: white;
      padding: 24px;
      border-radius: 16px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.05);
      border: 1px solid rgba(0,0,0,0.05);
    }
    :host-context(.dark-theme) .chart-card,
    :host-context(.dark-theme) .activity-card {
      background: #1e293b;
      border-color: rgba(255,255,255,0.05);
    }
    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }
    .card-header h3 {
      font-size: 18px;
      font-weight: 600;
      color: #1e293b;
      margin: 0;
    }
    :host-context(.dark-theme) .card-header h3 {
      color: #f1f5f9;
    }
    .period {
      font-size: 13px;
      color: #64748b;
    }
    .view-all {
      font-size: 13px;
      color: #6366f1;
    }
    .chart-placeholder {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      height: 200px;
      gap: 12px;
    }
    .bar {
      flex: 1;
      background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
      border-radius: 8px 8px 0 0;
      position: relative;
      transition: all 0.3s ease;
      cursor: pointer;
    }
    .bar:hover {
      opacity: 0.8;
      transform: translateY(-4px);
    }
    .bar span {
      position: absolute;
      bottom: -24px;
      left: 50%;
      transform: translateX(-50%);
      font-size: 12px;
      color: #64748b;
      white-space: nowrap;
    }
    .activity-list {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .activity-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px;
      border-radius: 12px;
      transition: all 0.2s ease;
    }
    .activity-item:hover {
      background: rgba(99, 102, 241, 0.05);
    }
    .activity-icon {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .activity-icon mat-icon {
      font-size: 20px;
      width: 20px;
      height: 20px;
      color: white;
    }
    .activity-icon.borrowed {
      background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
    }
    .activity-icon.returned {
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    }
    .activity-icon.member {
      background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
    }
    .activity-details {
      flex: 1;
    }
    .activity-title {
      font-size: 14px;
      font-weight: 500;
      color: #1e293b;
      margin-bottom: 2px;
    }
    :host-context(.dark-theme) .activity-title {
      color: #f1f5f9;
    }
    .activity-desc {
      font-size: 13px;
      color: #64748b;
    }
    .activity-time {
      font-size: 12px;
      color: #94a3b8;
    }
    .actions-section h2 {
      font-size: 20px;
      font-weight: 600;
      color: #1e293b;
      margin: 0 0 20px 0;
    }
    :host-context(.dark-theme) .actions-section h2 {
      color: #f1f5f9;
    }
    .actions-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 20px;
    }
    .action-card {
      background: white;
      padding: 24px;
      border-radius: 16px;
      cursor: pointer;
      transition: all 0.3s ease;
      box-shadow: 0 1px 3px rgba(0,0,0,0.05);
      border: 1px solid rgba(0,0,0,0.05);
    }
    :host-context(.dark-theme) .action-card {
      background: #1e293b;
      border-color: rgba(255,255,255,0.05);
    }
    .action-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    }
    .action-icon {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 16px;
    }
    .action-icon mat-icon {
      font-size: 24px;
      width: 24px;
      height: 24px;
      color: white;
    }
    .books-icon {
      background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
    }
    .borrow-icon {
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    }
    .return-icon {
      background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
    }
    .members-icon {
      background: linear-gradient(135deg, #ec4899 0%, #db2777 100%);
    }
    .action-card h3 {
      font-size: 16px;
      font-weight: 600;
      color: #1e293b;
      margin: 0 0 6px 0;
    }
    :host-context(.dark-theme) .action-card h3 {
      color: #f1f5f9;
    }
    .action-card p {
      font-size: 13px;
      color: #64748b;
      margin: 0;
    }
    @media (max-width: 1024px) {
      .content-grid {
        grid-template-columns: 1fr;
      }
    }
    @media (max-width: 768px) {
      .dashboard-container {
        padding: 20px;
      }
      .stats-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  totalBooks = 0;
  availableBooks = 0;
  totalMembers = 0;
  activeTransactions = 0;

  constructor(private bookService: BookService, private memberService: MemberService, private transactionService: TransactionService) {}

  ngOnInit() {
    this.bookService.getBooks().subscribe(books => {
      this.totalBooks = books.length;
      this.availableBooks = books.filter(b => b.available).length;
    });
    this.memberService.getMembers().subscribe(members => {
      this.totalMembers = members.filter(m => m.isActive).length;
    });
    this.transactionService.getTransactions().subscribe(transactions => {
      this.activeTransactions = transactions.filter(t => t.status === 'borrowed').length;
    });
  }
}
