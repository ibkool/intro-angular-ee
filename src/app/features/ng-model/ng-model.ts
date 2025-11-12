import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ng-model',
  standalone: true,
  imports: [FormsModule],
  template: `
    <h2>ngModel</h2>
    <input type="text" [(ngModel)]="name" />
    <p>Nombre: {{ name }}</p>
  `,
  styleUrl: './ng-model.css',
})
export class NgModelComponent {
  name = '';
}
