import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, MatSnackBarModule],
  template: `
    <div class="login-wrapper">
      <div class="login-left">
        <div class="brand-section">
          <div class="brand-logo">
            <mat-icon>local_library</mat-icon>
          </div>
          <h1>LibraryHub</h1>
          <p>Modern library management made simple</p>
        </div>
        <div class="features">
          <div class="feature">
            <mat-icon>check_circle</mat-icon>
            <span>Manage books efficiently</span>
          </div>
          <div class="feature">
            <mat-icon>check_circle</mat-icon>
            <span>Track member activities</span>
          </div>
          <div class="feature">
            <mat-icon>check_circle</mat-icon>
            <span>Real-time analytics</span>
          </div>
        </div>
      </div>
      <div class="login-right">
        <button mat-icon-button class="theme-btn" (click)="toggleTheme()">
          <mat-icon>{{isDark ? 'light_mode' : 'dark_mode'}}</mat-icon>
        </button>
        <div class="form-container">
          <div class="form-header">
            <h2>Welcome back</h2>
            <p>Enter your credentials to access your account</p>
          </div>
          <form [formGroup]="form" (ngSubmit)="login()">
            <mat-form-field appearance="outline">
              <mat-label>Email</mat-label>
              <input matInput type="email" formControlName="email">
              <mat-icon matPrefix>email</mat-icon>
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Password</mat-label>
              <input matInput [type]="hide ? 'password' : 'text'" formControlName="password">
              <mat-icon matPrefix>lock</mat-icon>
              <button mat-icon-button matSuffix (click)="hide = !hide" type="button">
                <mat-icon>{{hide ? 'visibility_off' : 'visibility'}}</mat-icon>
              </button>
            </mat-form-field>
            <div class="form-options">
              <label class="remember">
                <input type="checkbox">
                <span>Remember me</span>
              </label>
              <a href="#" class="forgot">Forgot password?</a>
            </div>
            <button mat-raised-button type="submit" class="submit-btn" [disabled]="!form.valid || loading">
              {{loading ? 'Signing in...' : 'Sign In'}}
            </button>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-wrapper {
      display: flex;
      min-height: 100vh;
    }
    .login-left {
      flex: 1;
      background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
      padding: 80px 60px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      position: relative;
      overflow: hidden;
    }
    .login-left::before {
      content: '';
      position: absolute;
      width: 400px;
      height: 400px;
      background: rgba(255,255,255,0.1);
      border-radius: 50%;
      top: -200px;
      right: -100px;
    }
    .login-left::after {
      content: '';
      position: absolute;
      width: 300px;
      height: 300px;
      background: rgba(255,255,255,0.1);
      border-radius: 50%;
      bottom: -150px;
      left: -100px;
    }
    .brand-section {
      position: relative;
      z-index: 1;
      margin-bottom: 60px;
    }
    .brand-logo {
      width: 80px;
      height: 80px;
      background: rgba(255,255,255,0.2);
      backdrop-filter: blur(10px);
      border-radius: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 24px;
    }
    .brand-logo mat-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      color: white;
    }
    .brand-section h1 {
      font-size: 48px;
      font-weight: 700;
      color: white;
      margin: 0 0 16px 0;
      letter-spacing: -1px;
    }
    .brand-section p {
      font-size: 20px;
      color: rgba(255,255,255,0.9);
      margin: 0;
    }
    .features {
      position: relative;
      z-index: 1;
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    .feature {
      display: flex;
      align-items: center;
      gap: 16px;
      color: white;
      font-size: 16px;
    }
    .feature mat-icon {
      font-size: 24px;
      width: 24px;
      height: 24px;
    }
    .login-right {
      flex: 1;
      background: white;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 60px;
      position: relative;
    }
    :host-context(.dark-theme) .login-right {
      background: #0f172a;
    }
    .theme-btn {
      position: absolute;
      top: 24px;
      right: 24px;
      color: #64748b;
    }
    :host-context(.dark-theme) .theme-btn {
      color: #94a3b8;
    }
    .form-container {
      width: 100%;
      max-width: 440px;
    }
    .form-header {
      margin-bottom: 40px;
    }
    .form-header h2 {
      font-size: 32px;
      font-weight: 700;
      color: #1e293b;
      margin: 0 0 12px 0;
      letter-spacing: -0.5px;
    }
    :host-context(.dark-theme) .form-header h2 {
      color: #f1f5f9;
    }
    .form-header p {
      font-size: 15px;
      color: #64748b;
      margin: 0;
    }
    form {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }
    mat-form-field {
      width: 100%;
    }
    .form-options {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: -8px;
    }
    .remember {
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      font-size: 14px;
      color: #64748b;
    }
    .remember input {
      width: 16px;
      height: 16px;
      cursor: pointer;
    }
    .forgot {
      font-size: 14px;
      color: #6366f1;
      text-decoration: none;
      font-weight: 500;
    }
    .forgot:hover {
      color: #4f46e5;
    }
    .submit-btn {
      height: 52px;
      font-size: 16px;
      font-weight: 600;
      background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
      color: white;
      border-radius: 12px;
      box-shadow: 0 4px 16px rgba(99, 102, 241, 0.3);
      transition: all 0.3s ease;
    }
    .submit-btn:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(99, 102, 241, 0.4);
    }
    @media (max-width: 1024px) {
      .login-left {
        display: none;
      }
      .login-right {
        flex: 1;
      }
    }
    @media (max-width: 640px) {
      .login-right {
        padding: 32px 24px;
      }
    }
  `]
})
export class LoginComponent {
  form: FormGroup;
  hide = true;
  loading = false;
  isDark = false;

  constructor(private fb: FormBuilder, private router: Router, private snackBar: MatSnackBar, private authService: AuthService) {
    this.form = this.fb.group({
      email: ['admin@library.com', [Validators.required, Validators.email]],
      password: ['admin123', Validators.required]
    });
    this.isDark = document.body.classList.contains('dark-theme');
  }

  toggleTheme() {
    this.isDark = !this.isDark;
    document.body.classList.toggle('dark-theme');
  }

  login() {
    if (this.form.valid) {
      this.loading = true;
      const { email, password } = this.form.value;
      this.authService.login(email, password).subscribe({
        next: (user) => {
          this.snackBar.open(`Welcome ${user.name}!`, '', { duration: 2000 });
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          this.loading = false;
          this.snackBar.open(err.message || 'Login failed', 'Close', { duration: 3000 });
        }
      });
    }
  }
}
