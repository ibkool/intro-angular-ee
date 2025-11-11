import { Component, signal, computed } from '@angular/core';

@Component({
  selector: 'app-signals',
  standalone: true,
  imports: [],
  template: `
    <h2>Signals</h2>
    <p>Número:</p>
    <p>Es par:</p>
    <button>Número aleatorio</button>
  `,
  styles: `
    p {
      font-size: 18px;
      font-weight: 500;
      color: #1f2937;
      margin-bottom: 12px;
      padding: 12px 16px;
      background-color: #f3f4f6;
      border-radius: 6px;
      border-left: 4px solid #3b82f6;
    }
  `,
})
export class SignalsComponent {}
