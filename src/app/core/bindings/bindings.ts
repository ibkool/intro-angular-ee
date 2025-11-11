import { Component } from '@angular/core';

@Component({
  selector: 'app-bindings',
  standalone: true,
  imports: [],
  template: `
    <h2>Bindings</h2>
    <h3 [style.color]="color">{{ title }}</h3>
    <button (click)="changeColor()">Change Color</button>
  `,
  styles: `
    button {
      margin-top: 12px;
    }
  `,
})
export class BindingsComponent {
  protected readonly title = 'Intro a Angular Enterprise ';
  protected color = '#F5276C';

  protected generateRandomHexColor(): string {
    return (
      '#' +
      Math.floor(Math.random() * 16777215)
        .toString(16)
        .padStart(6, '0')
    );
  }

  protected changeColor() {
    this.color = this.generateRandomHexColor();
  }
}
