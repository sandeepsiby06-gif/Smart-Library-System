import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-add-book-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatDatepickerModule, MatNativeDateModule, MatSelectModule, MatIconModule],
  template: `
    <h2 mat-dialog-title style="display: flex; align-items: center; gap: 12px;">
      <mat-icon color="primary">add_circle</mat-icon>
      Add New Book
    </h2>
    <mat-dialog-content style="max-height: 70vh;">
      <form [formGroup]="bookForm" style="display: flex; flex-direction: column; gap: 16px; padding: 8px 0;">
        <mat-form-field appearance="outline">
          <mat-label>Book Title</mat-label>
          <input matInput formControlName="title" required>
          <mat-icon matPrefix>title</mat-icon>
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>Author Name</mat-label>
          <input matInput formControlName="author" required>
          <mat-icon matPrefix>person</mat-icon>
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>ISBN Number</mat-label>
          <input matInput formControlName="isbn" required>
          <mat-icon matPrefix>tag</mat-icon>
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>Genre</mat-label>
          <mat-select formControlName="genre" required>
            <mat-option value="Programming">Programming</mat-option>
            <mat-option value="Computer Science">Computer Science</mat-option>
            <mat-option value="Software Engineering">Software Engineering</mat-option>
            <mat-option value="JavaScript">JavaScript</mat-option>
            <mat-option value="Web Development">Web Development</mat-option>
          </mat-select>
          <mat-icon matPrefix>category</mat-icon>
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>Published Date</mat-label>
          <input matInput [matDatepicker]="picker" formControlName="publishedDate" required>
          <mat-datepicker-toggle matSuffix [for]="picker"></mat-datepicker-toggle>
          <mat-datepicker #picker></mat-datepicker>
          <mat-icon matPrefix>event</mat-icon>
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>Total Copies</mat-label>
          <input matInput type="number" formControlName="totalCopies" required>
          <mat-icon matPrefix>inventory</mat-icon>
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>Description</mat-label>
          <textarea matInput formControlName="description" rows="3"></textarea>
          <mat-icon matPrefix>description</mat-icon>
        </mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end" style="padding: 16px 24px;">
      <button mat-button (click)="onCancel()">Cancel</button>
      <button mat-raised-button color="primary" (click)="onSubmit()" [disabled]="!bookForm.valid">
        <mat-icon>add</mat-icon>
        Add Book
      </button>
    </mat-dialog-actions>
  `
})
export class AddBookDialogComponent {
  bookForm: FormGroup;

  constructor(private fb: FormBuilder, private dialogRef: MatDialogRef<AddBookDialogComponent>) {
    this.bookForm = this.fb.group({
      title: ['', Validators.required],
      author: ['', Validators.required],
      isbn: ['', Validators.required],
      genre: ['', Validators.required],
      publishedDate: ['', Validators.required],
      totalCopies: [1, [Validators.required, Validators.min(1)]],
      description: ['']
    });
  }

  onSubmit() {
    if (this.bookForm.valid) {
      const book = { ...this.bookForm.value, id: 0, available: true, availableCopies: this.bookForm.value.totalCopies };
      this.dialogRef.close(book);
    }
  }

  onCancel() {
    this.dialogRef.close();
  }
}
