import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, MatIconModule],
  template: `
    <div class="sidebar">
      <div class="sidebar-header">
        <mat-icon class="logo-icon">local_library</mat-icon>
        <span class="logo-text">LibraryHub</span>
      </div>
      <nav class="sidebar-nav">
        <a routerLink="/dashboard" routerLinkActive="active" class="nav-item">
          <mat-icon>dashboard</mat-icon>
          <span>Dashboard</span>
        </a>
        <a routerLink="/books" routerLinkActive="active" class="nav-item">
          <mat-icon>library_books</mat-icon>
          <span>Books</span>
        </a>
        @if (canAccessAdmin) {
          <a routerLink="/borrow" routerLinkActive="active" class="nav-item">
            <mat-icon>book</mat-icon>
            <span>Borrow</span>
          </a>
          <a routerLink="/return" routerLinkActive="active" class="nav-item">
            <mat-icon>assignment_return</mat-icon>
            <span>Return</span>
          </a>
          <a routerLink="/members" routerLinkActive="active" class="nav-item">
            <mat-icon>people</mat-icon>
            <span>Members</span>
          </a>
        }
        <a routerLink="/reports" routerLinkActive="active" class="nav-item">
          <mat-icon>bar_chart</mat-icon>
          <span>Reports</span>
        </a>
        <a routerLink="/settings" routerLinkActive="active" class="nav-item">
          <mat-icon>settings</mat-icon>
          <span>Settings</span>
        </a>
      </nav>
    </div>
  `,
  styles: [`
    .sidebar {
      width: 260px;
      height: 100vh;
      background: white;
      border-right: 1px solid #e5e7eb;
      display: flex;
      flex-direction: column;
      position: fixed;
      left: 0;
      top: 0;
      z-index: 100;
    }
    :host-context(.dark-theme) .sidebar {
      background: #1e293b;
      border-right-color: rgba(255,255,255,0.05);
    }
    .sidebar-header {
      padding: 24px 20px;
      display: flex;
      align-items: center;
      gap: 12px;
      border-bottom: 1px solid #e5e7eb;
    }
    :host-context(.dark-theme) .sidebar-header {
      border-bottom-color: rgba(255,255,255,0.05);
    }
    .logo-icon {
      font-size: 32px;
      width: 32px;
      height: 32px;
      color: #6366f1;
    }
    .logo-text {
      font-size: 20px;
      font-weight: 700;
      color: #1e293b;
      letter-spacing: -0.5px;
    }
    :host-context(.dark-theme) .logo-text {
      color: #f1f5f9;
    }
    .sidebar-nav {
      padding: 20px 12px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .nav-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      border-radius: 10px;
      color: #64748b;
      text-decoration: none;
      font-size: 15px;
      font-weight: 500;
      transition: all 0.2s ease;
    }
    .nav-item mat-icon {
      font-size: 22px;
      width: 22px;
      height: 22px;
    }
    .nav-item:hover {
      background: rgba(99, 102, 241, 0.08);
      color: #6366f1;
    }
    .nav-item.active {
      background: rgba(99, 102, 241, 0.1);
      color: #6366f1;
    }
  `]
})
export class SidebarComponent {
  canAccessAdmin = false;

  constructor(private authService: AuthService) {
    this.canAccessAdmin = this.authService.hasRole(['admin', 'librarian']);
  }
}
