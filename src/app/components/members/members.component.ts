import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MemberService } from '../../services/member.service';
import { Member } from '../../models/book.model';

@Component({
  selector: 'app-members',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatCardModule, MatIconModule, MatChipsModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <h1>Library Members</h1>
        <p>View and manage member accounts</p>
      </div>
      <div class="table-card">
        <table mat-table [dataSource]="members" class="members-table">
          <ng-container matColumnDef="name">
            <th mat-header-cell *matHeaderCellDef>Name</th>
            <td mat-cell *matCellDef="let m" class="name-cell">{{ m.name }}</td>
          </ng-container>
          <ng-container matColumnDef="email">
            <th mat-header-cell *matHeaderCellDef>Email</th>
            <td mat-cell *matCellDef="let m">{{ m.email }}</td>
          </ng-container>
          <ng-container matColumnDef="phone">
            <th mat-header-cell *matHeaderCellDef>Phone</th>
            <td mat-cell *matCellDef="let m">{{ m.phone }}</td>
          </ng-container>
          <ng-container matColumnDef="membershipDate">
            <th mat-header-cell *matHeaderCellDef>Member Since</th>
            <td mat-cell *matCellDef="let m">{{ m.membershipDate | date:'MMM d, y' }}</td>
          </ng-container>
          <ng-container matColumnDef="status">
            <th mat-header-cell *matHeaderCellDef>Status</th>
            <td mat-cell *matCellDef="let m">
              <span class="status-badge" [class.active]="m.isActive" [class.inactive]="!m.isActive">
                {{ m.isActive ? 'Active' : 'Inactive' }}
              </span>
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
    .members-table { width: 100%; }
    .name-cell { font-weight: 500; color: #1e293b; }
    :host-context(.dark-theme) .name-cell { color: #f1f5f9; }
    .status-badge { display: inline-block; padding: 4px 12px; border-radius: 12px; font-size: 13px; font-weight: 500; }
    .status-badge.active { background: rgba(16, 185, 129, 0.1); color: #10b981; }
    .status-badge.inactive { background: rgba(239, 68, 68, 0.1); color: #ef4444; }
    .table-row { transition: all 0.2s ease; }
    .table-row:hover { background: rgba(99, 102, 241, 0.03); }
  `]
})
export class MembersComponent implements OnInit {
  members: Member[] = [];
  cols = ['name', 'email', 'phone', 'membershipDate', 'status'];

  constructor(private memberService: MemberService) {}

  ngOnInit() {
    this.memberService.getMembers().subscribe(members => this.members = members);
  }
}
