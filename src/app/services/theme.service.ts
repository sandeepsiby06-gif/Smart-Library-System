import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private darkMode = new BehaviorSubject<boolean>(this.getStoredTheme());
  darkMode$ = this.darkMode.asObservable();

  private getStoredTheme(): boolean {
    return localStorage.getItem('darkMode') === 'true';
  }

  toggleTheme() {
    const isDark = !this.darkMode.value;
    this.darkMode.next(isDark);
    localStorage.setItem('darkMode', String(isDark));
    this.applyTheme(isDark);
  }

  applyTheme(isDark: boolean) {
    if (isDark) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }

  initTheme() {
    this.applyTheme(this.darkMode.value);
  }

  isDarkMode(): boolean {
    return this.darkMode.value;
  }
}
