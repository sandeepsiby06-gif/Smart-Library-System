import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatButtonModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <div>
          <h1>Reports & Analytics</h1>
          <p>View library statistics and insights</p>
        </div>
        <button mat-raised-button color="primary">
          <mat-icon>download</mat-icon>
          <span>Export Report</span>
        </button>
      </div>
      <div class="stats-row">
        <div class="stat-card">
          <div class="stat-icon books">
            <mat-icon>trending_up</mat-icon>
          </div>
          <div class="stat-info">
            <div class="stat-label">Total Circulation</div>
            <div class="stat-value">1,247</div>
            <div class="stat-change positive">+12.5% this month</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon members">
            <mat-icon>people</mat-icon>
          </div>
          <div class="stat-info">
            <div class="stat-label">Active Members</div>
            <div class="stat-value">342</div>
            <div class="stat-change positive">+8.2% this month</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon loans">
            <mat-icon>auto_stories</mat-icon>
          </div>
          <div class="stat-info">
            <div class="stat-label">Popular Genre</div>
            <div class="stat-value">Fiction</div>
            <div class="stat-change">45% of loans</div>
          </div>
        </div>
      </div>
      <div class="charts-grid">
        <div class="chart-card">
          <div class="card-header">
            <h3>Monthly Circulation</h3>
            <span class="period">Last 6 months</span>
          </div>
          <div class="chart-area">
            <div class="bar-chart">
              <div class="bar" style="height: 60%"><span>Jan</span></div>
              <div class="bar" style="height: 75%"><span>Feb</span></div>
              <div class="bar" style="height: 55%"><span>Mar</span></div>
              <div class="bar" style="height: 85%"><span>Apr</span></div>
              <div class="bar" style="height: 70%"><span>May</span></div>
              <div class="bar" style="height: 90%"><span>Jun</span></div>
            </div>
          </div>
        </div>
        <div class="chart-card">
          <div class="card-header">
            <h3>Book Categories</h3>
            <span class="period">Distribution</span>
          </div>
          <div class="category-list">
            <div class="category-item">
              <div class="category-info">
                <span class="category-name">Fiction</span>
                <span class="category-count">450 books</span>
              </div>
              <div class="progress-bar">
                <div class="progress-fill" style="width: 45%"></div>
              </div>
            </div>
            <div class="category-item">
              <div class="category-info">
                <span class="category-name">Non-Fiction</span>
                <span class="category-count">320 books</span>
              </div>
              <div class="progress-bar">
                <div class="progress-fill" style="width: 32%"></div>
              </div>
            </div>
            <div class="category-item">
              <div class="category-info">
                <span class="category-name">Science</span>
                <span class="category-count">180 books</span>
              </div>
              <div class="progress-bar">
                <div class="progress-fill" style="width: 18%"></div>
              </div>
            </div>
            <div class="category-item">
              <div class="category-info">
                <span class="category-name">History</span>
                <span class="category-count">150 books</span>
              </div>
              <div class="progress-bar">
                <div class="progress-fill" style="width: 15%"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-container { padding: 32px; max-width: 1400px; margin: 0 auto; }
    .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 32px; }
    .page-header h1 { font-size: 32px; font-weight: 600; color: #1e293b; margin: 0 0 8px 0; }
    :host-context(.dark-theme) .page-header h1 { color: #f1f5f9; }
    .page-header p { font-size: 15px; color: #64748b; margin: 0; }
    .page-header button { display: flex; align-items: center; gap: 8px; height: 44px; padding: 0 24px; }
    .stats-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; margin-bottom: 32px; }
    .stat-card { background: white; padding: 24px; border-radius: 16px; display: flex; gap: 20px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); border: 1px solid rgba(0,0,0,0.05); }
    :host-context(.dark-theme) .stat-card { background: #1e293b; border-color: rgba(255,255,255,0.05); }
    .stat-icon { width: 56px; height: 56px; border-radius: 14px; display: flex; align-items: center; justify-content: center; }
    .stat-icon mat-icon { font-size: 28px; width: 28px; height: 28px; color: white; }
    .stat-icon.books { background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); }
    .stat-icon.members { background: linear-gradient(135deg, #10b981 0%, #059669 100%); }
    .stat-icon.loans { background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); }
    .stat-info { flex: 1; }
    .stat-label { font-size: 13px; color: #64748b; margin-bottom: 8px; display: block; }
    .stat-value { font-size: 28px; font-weight: 700; color: #1e293b; margin-bottom: 4px; }
    :host-context(.dark-theme) .stat-value { color: #f1f5f9; }
    .stat-change { font-size: 13px; color: #64748b; }
    .stat-change.positive { color: #10b981; }
    .charts-grid { display: grid; grid-template-columns: 1.5fr 1fr; gap: 24px; }
    .chart-card { background: white; padding: 28px; border-radius: 16px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); border: 1px solid rgba(0,0,0,0.05); }
    :host-context(.dark-theme) .chart-card { background: #1e293b; border-color: rgba(255,255,255,0.05); }
    .card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
    .card-header h3 { font-size: 18px; font-weight: 600; color: #1e293b; margin: 0; }
    :host-context(.dark-theme) .card-header h3 { color: #f1f5f9; }
    .period { font-size: 13px; color: #64748b; }
    .chart-area { height: 280px; }
    .bar-chart { display: flex; align-items: flex-end; justify-content: space-between; height: 100%; gap: 16px; }
    .bar { flex: 1; background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); border-radius: 8px 8px 0 0; position: relative; transition: all 0.3s ease; cursor: pointer; }
    .bar:hover { opacity: 0.8; transform: translateY(-4px); }
    .bar span { position: absolute; bottom: -24px; left: 50%; transform: translateX(-50%); font-size: 12px; color: #64748b; }
    .category-list { display: flex; flex-direction: column; gap: 20px; }
    .category-item { }
    .category-info { display: flex; justify-content: space-between; margin-bottom: 8px; }
    .category-name { font-size: 14px; font-weight: 500; color: #1e293b; }
    :host-context(.dark-theme) .category-name { color: #f1f5f9; }
    .category-count { font-size: 13px; color: #64748b; }
    .progress-bar { height: 8px; background: rgba(99, 102, 241, 0.1); border-radius: 4px; overflow: hidden; }
    .progress-fill { height: 100%; background: linear-gradient(90deg, #6366f1 0%, #8b5cf6 100%); border-radius: 4px; transition: width 0.3s ease; }
    @media (max-width: 1024px) { .charts-grid { grid-template-columns: 1fr; } }
  `]
})
export class ReportsComponent {}
