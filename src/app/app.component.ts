import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './components/navbar/navbar.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, SidebarComponent, CommonModule],
  template: `
    @if (showLayout) {
      <div class="app-layout">
        <app-sidebar></app-sidebar>
        <div class="main-content">
          <app-navbar></app-navbar>
          <div class="content-area">
            <router-outlet></router-outlet>
          </div>
        </div>
      </div>
    } @else {
      <router-outlet></router-outlet>
    }
  `,
  styles: [`
    .app-layout {
      display: flex;
      min-height: 100vh;
    }
    .main-content {
      flex: 1;
      margin-left: 260px;
      display: flex;
      flex-direction: column;
    }
    .content-area {
      flex: 1;
      overflow-y: auto;
    }
  `]
})
export class AppComponent implements OnInit {
  showLayout = false;

  constructor(private router: Router, private themeService: ThemeService) {
    this.router.events.subscribe(() => {
      this.showLayout = !this.router.url.includes('/login');
    });
  }

  ngOnInit() {
    this.themeService.initTheme();
  }
}
