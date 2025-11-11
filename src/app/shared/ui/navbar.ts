import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <div class="navbar-container">
        <div class="navbar-brand">
          <a routerLink="/" class="brand-link">
            <img src="/lockup_angular_wht.svg" alt="Angular" class="brand-icon brand-icon-lockup" />
            <img src="/icon_angular_wht.svg" alt="Angular" class="brand-icon brand-icon-icon" />
          </a>
        </div>
        <ul class="navbar-menu">
          <li>
            <a
              routerLink="/bindings"
              routerLinkActive="active"
              [routerLinkActiveOptions]="{ exact: false }"
            >
              Bindings
            </a>
          </li>
          <li>
            <a
              routerLink="/ng-model"
              routerLinkActive="active"
              [routerLinkActiveOptions]="{ exact: false }"
            >
              ngModel
            </a>
          </li>
          <li>
            <a
              routerLink="/signals"
              routerLinkActive="active"
              [routerLinkActiveOptions]="{ exact: false }"
            >
              Signals
            </a>
          </li>
          <li>
            <a
              routerLink="/control-flow"
              routerLinkActive="active"
              [routerLinkActiveOptions]="{ exact: false }"
            >
              Control Flow
            </a>
          </li>
          <li>
            <a
              routerLink="/component-communication"
              routerLinkActive="active"
              [routerLinkActiveOptions]="{ exact: false }"
            >
              Component Communication
            </a>
          </li>
          <li>
            <a
              routerLink="/pipes"
              routerLinkActive="active"
              [routerLinkActiveOptions]="{ exact: false }"
            >
              Pipes
            </a>
          </li>
          <li>
            <a
              routerLink="/directives"
              routerLinkActive="active"
              [routerLinkActiveOptions]="{ exact: false }"
            >
              Directives
            </a>
          </li>
          <li>
            <a
              routerLink="/defer"
              routerLinkActive="active"
              [routerLinkActiveOptions]="{ exact: false }"
            >
              Defer
            </a>
          </li>
        </ul>
      </div>
    </nav>
  `,
  styles: [
    `
      .navbar {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        position: sticky;
        top: 0;
        z-index: 1000;
      }

      .navbar-container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 24px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        height: 64px;
      }

      .navbar-brand {
        display: flex;
        align-items: center;
      }

      .brand-link {
        text-decoration: none;
        color: white;
        display: flex;
        align-items: center;
      }

      .brand-icon {
        height: 40px;
        width: auto;
      }

      .brand-icon-icon {
        display: none;
      }

      .brand-icon-lockup {
        display: block;
      }

      .navbar-menu {
        display: flex;
        list-style: none;
        margin: 0;
        padding: 0;
        gap: 8px;
      }

      .navbar-menu li {
        margin: 0;
      }

      .navbar-menu a {
        display: block;
        padding: 8px 16px;
        color: rgba(255, 255, 255, 0.9);
        text-decoration: none;
        font-weight: 500;
        font-size: 14px;
        border-radius: 6px;
        transition: all 0.2s ease-in-out;
        white-space: nowrap;
      }

      .navbar-menu a:hover {
        background-color: rgba(255, 255, 255, 0.1);
        color: white;
      }

      .navbar-menu a.active {
        background-color: rgba(255, 255, 255, 0.2);
        color: white;
        font-weight: 600;
      }

      @media (max-width: 768px) {
        .navbar-container {
          flex-direction: column;
          height: auto;
          padding: 12px 24px;
        }

        .navbar-menu {
          flex-wrap: wrap;
          justify-content: center;
          margin-top: 12px;
        }

        .navbar-menu a {
          font-size: 13px;
          padding: 6px 12px;
        }

        .brand-icon-lockup {
          display: none;
        }

        .brand-icon-icon {
          display: block;
        }
      }
    `,
  ],
})
export class NavbarComponent {}
