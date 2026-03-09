import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { Router } from '@angular/router';

export interface User {
  id: number;
  email: string;
  name: string;
  role: 'admin' | 'librarian' | 'member';
  token?: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(this.getUserFromStorage());
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {}

  private getUserFromStorage(): User | null {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  }

  login(email: string, password: string): Observable<User> {
    // Mock login - replace with real API
    return new Observable(observer => {
      setTimeout(() => {
        let user: User;
        if (email === 'admin@library.com' && password === 'admin123') {
          user = { id: 1, email, name: 'Admin User', role: 'admin', token: 'mock-jwt-token-admin' };
        } else if (email === 'librarian@library.com' && password === 'lib123') {
          user = { id: 2, email, name: 'Librarian User', role: 'librarian', token: 'mock-jwt-token-lib' };
        } else if (email === 'member@library.com' && password === 'mem123') {
          user = { id: 3, email, name: 'Member User', role: 'member', token: 'mock-jwt-token-mem' };
        } else {
          observer.error({ message: 'Invalid credentials' });
          return;
        }
        localStorage.setItem('currentUser', JSON.stringify(user));
        this.currentUserSubject.next(user);
        observer.next(user);
        observer.complete();
      }, 500);
    });
  }

  logout() {
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  hasRole(roles: string[]): boolean {
    const user = this.currentUserValue;
    return user ? roles.includes(user.role) : false;
  }
}
