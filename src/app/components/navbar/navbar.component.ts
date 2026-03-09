import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { AuthService } from '../../services/auth.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, MatMenuModule, MatDividerModule, MatFormFieldModule, MatInputModule],
  template: `
    <div class="topbar">
      <div class="topbar-left">
        <mat-form-field appearance="outline" class="search-field">
          <mat-icon matPrefix>search</mat-icon>
          <input matInput placeholder="Search...">
        </mat-form-field>
      </div>
      <div class="topbar-right">
        <button mat-icon-button (click)="toggleTheme()" class="icon-btn">
          <mat-icon>{{isDark ? 'light_mode' : 'dark_mode'}}</mat-icon>
        </button>
        <button mat-button [matMenuTriggerFor]="menu" class="user-btn">
          <div class="user-avatar">{{currentUser?.name?.charAt(0)}}</div>
          <span class="user-name">{{ currentUser?.name }}</span>
          <mat-icon>expand_more</mat-icon>
        </button>
      </div>
      <mat-menu #menu="matMenu">
        <div class="menu-header">
          <div class="menu-avatar">{{currentUser?.name?.charAt(0)}}</div>
          <div class="menu-info">
            <div class="menu-name">{{ currentUser?.name }}</div>
            <div class="menu-role">{{ currentUser?.role }}</div>
          </div>
        </div>
        <mat-divider></mat-divider>
        <button mat-menu-item (click)="logout()">
          <mat-icon>logout</mat-icon>
          <span>Logout</span>
        </button>
      </mat-menu>
    </div>
  `,
  styles: [`
    .topbar {
      height: 64px;
      background: white;
      border-bottom: 1px solid #e5e7eb;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 32px;
      position: sticky;
      top: 0;
      z-index: 50;
    }
    :host-context(.dark-theme) .topbar {
      background: #1e293b;
      border-bottom-color: rgba(255,255,255,0.05);
    }
    .topbar-left {
      flex: 1;
      max-width: 500px;
    }
    .search-field {
      width: 100%;
    }
    .topbar-right {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .icon-btn {
      color: #64748b;
    }
    .user-btn {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 6px 12px;
      border-radius: 10px;
      transition: all 0.2s ease;
    }
    .user-btn:hover {
      background: rgba(99, 102, 241, 0.05);
    }
    .user-avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      font-size: 14px;
    }
    .user-name {
      font-weight: 500;
      font-size: 14px;
      color: #1e293b;
    }
    :host-context(.dark-theme) .user-name {
      color: #f1f5f9;
    }
    .menu-header {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px;
      background: rgba(99, 102, 241, 0.05);
    }
    .menu-avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      font-size: 16px;
    }
    .menu-name {
      font-weight: 600;
      font-size: 14px;
      color: #1e293b;
    }
    .menu-role {
      font-size: 12px;
      color: #64748b;
      text-transform: capitalize;
    }
    :host-context(.dark-theme) .menu-name {
      color: #f1f5f9;
    }
  `]
})
export class NavbarComponent {
  currentUser: any;
  canAccessAdmin = false;
  isDark = false;

  constructor(public authService: AuthService, private router: Router, private themeService: ThemeService) {
    this.currentUser = this.authService.currentUserValue;
    this.canAccessAdmin = this.authService.hasRole(['admin', 'librarian']);
    this.themeService.darkMode$.subscribe(dark => this.isDark = dark);
  }

  toggleTheme() {
    this.themeService.toggleTheme();
  }

  logout() {
    this.authService.logout();
  }
}
