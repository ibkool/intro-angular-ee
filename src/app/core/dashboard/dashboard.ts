import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  template: ` <h2>Dashboard</h2> `,
  styles: [
    `
      h2 {
        margin-bottom: 16px;
      }
      p {
        color: #666;
      }
    `,
  ],
})
export class DashboardComponent {}
