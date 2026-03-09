import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ThemeService } from '../../services/theme.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatButtonModule, MatSlideToggleModule, MatFormFieldModule, MatInputModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <h1>Settings</h1>
        <p>Manage your account and preferences</p>
      </div>
      <div class="settings-grid">
        <div class="settings-card">
          <div class="card-header">
            <mat-icon>person</mat-icon>
            <h3>Profile Information</h3>
          </div>
          <div class="form-group">
            <mat-form-field appearance="outline">
              <mat-label>Full Name</mat-label>
              <input matInput [value]="currentUser?.name">
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Email</mat-label>
              <input matInput type="email" [value]="currentUser?.email">
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Role</mat-label>
              <input matInput [value]="currentUser?.role" disabled>
            </mat-form-field>
            <button mat-raised-button color="primary">Save Changes</button>
          </div>
        </div>
        <div class="settings-card">
          <div class="card-header">
            <mat-icon>palette</mat-icon>
            <h3>Appearance</h3>
          </div>
          <div class="setting-item">
            <div class="setting-info">
              <div class="setting-label">Dark Mode</div>
              <div class="setting-desc">Toggle dark theme</div>
            </div>
            <mat-slide-toggle [checked]="isDark" (change)="toggleTheme()"></mat-slide-toggle>
          </div>
        </div>
        <div class="settings-card">
          <div class="card-header">
            <mat-icon>notifications</mat-icon>
            <h3>Notifications</h3>
          </div>
          <div class="setting-item">
            <div class="setting-info">
              <div class="setting-label">Email Notifications</div>
              <div class="setting-desc">Receive email updates</div>
            </div>
            <mat-slide-toggle [checked]="true"></mat-slide-toggle>
          </div>
          <div class="setting-item">
            <div class="setting-info">
              <div class="setting-label">Overdue Reminders</div>
              <div class="setting-desc">Get notified about overdue books</div>
            </div>
            <mat-slide-toggle [checked]="true"></mat-slide-toggle>
          </div>
          <div class="setting-item">
            <div class="setting-info">
              <div class="setting-label">New Book Alerts</div>
              <div class="setting-desc">Notify when new books are added</div>
            </div>
            <mat-slide-toggle [checked]="false"></mat-slide-toggle>
          </div>
        </div>
        <div class="settings-card">
          <div class="card-header">
            <mat-icon>security</mat-icon>
            <h3>Security</h3>
          </div>
          <div class="form-group">
            <mat-form-field appearance="outline">
              <mat-label>Current Password</mat-label>
              <input matInput type="password">
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>New Password</mat-label>
              <input matInput type="password">
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Confirm Password</mat-label>
              <input matInput type="password">
            </mat-form-field>
            <button mat-raised-button color="primary">Update Password</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-container { padding: 32px; max-width: 1200px; margin: 0 auto; }
    .page-header { margin-bottom: 32px; }
    .page-header h1 { font-size: 32px; font-weight: 600; color: #1e293b; margin: 0 0 8px 0; }
    :host-context(.dark-theme) .page-header h1 { color: #f1f5f9; }
    .page-header p { font-size: 15px; color: #64748b; margin: 0; }
    .settings-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)); gap: 24px; }
    .settings-card { background: white; padding: 28px; border-radius: 16px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); border: 1px solid rgba(0,0,0,0.05); }
    :host-context(.dark-theme) .settings-card { background: #1e293b; border-color: rgba(255,255,255,0.05); }
    .card-header { display: flex; align-items: center; gap: 12px; margin-bottom: 24px; padding-bottom: 16px; border-bottom: 1px solid rgba(0,0,0,0.05); }
    :host-context(.dark-theme) .card-header { border-bottom-color: rgba(255,255,255,0.05); }
    .card-header mat-icon { color: #6366f1; font-size: 24px; width: 24px; height: 24px; }
    .card-header h3 { font-size: 18px; font-weight: 600; color: #1e293b; margin: 0; }
    :host-context(.dark-theme) .card-header h3 { color: #f1f5f9; }
    .form-group { display: flex; flex-direction: column; gap: 20px; }
    .form-group mat-form-field { width: 100%; }
    .form-group button { align-self: flex-start; }
    .setting-item { display: flex; justify-content: space-between; align-items: center; padding: 16px 0; border-bottom: 1px solid rgba(0,0,0,0.05); }
    :host-context(.dark-theme) .setting-item { border-bottom-color: rgba(255,255,255,0.05); }
    .setting-item:last-child { border-bottom: none; }
    .setting-info { flex: 1; }
    .setting-label { font-size: 15px; font-weight: 500; color: #1e293b; margin-bottom: 4px; }
    :host-context(.dark-theme) .setting-label { color: #f1f5f9; }
    .setting-desc { font-size: 13px; color: #64748b; }
    @media (max-width: 768px) { .settings-grid { grid-template-columns: 1fr; } }
  `]
})
export class SettingsComponent {
  isDark = false;
  currentUser: any;

  constructor(private themeService: ThemeService, private authService: AuthService) {
    this.isDark = this.themeService.isDarkMode();
    this.currentUser = this.authService.currentUserValue;
  }

  toggleTheme() {
    this.themeService.toggleTheme();
    this.isDark = this.themeService.isDarkMode();
  }
}
