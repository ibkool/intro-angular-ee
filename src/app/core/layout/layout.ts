import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { CommonModule } from '@angular/common';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatSidenavModule,
    MatButtonModule,
    MatIconModule,
    MatListModule,
    MatToolbarModule,
    MatMenuModule,
    MatDividerModule,
    CommonModule,
  ],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class LayoutComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  opened = true;
  user = this.authService.user;

  menuItems = [
    { path: '/bindings', label: 'Bindings', icon: 'code' },
    { path: '/ng-model', label: 'ngModel', icon: 'input' },
    { path: '/signals', label: 'Signals', icon: 'signal_cellular_alt' },
    { path: '/control-flow', label: 'Control Flow', icon: 'call_split' },
    {
      path: '/component-communication',
      label: 'Component Communication',
      icon: 'share',
    },
    { path: '/pipes', label: 'Pipes', icon: 'transform' },
    { path: '/directives', label: 'Directives', icon: 'settings' },
    { path: '/defer', label: 'Defer', icon: 'schedule' },
  ];

  toggleSidenav() {
    this.opened = !this.opened;
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
