import { Component } from '@angular/core';

@Component({
  selector: 'app-bindings',
  standalone: true,
  imports: [],
  template: `
    <h2>Bindings</h2>
    <h3></h3>
    <button>Cambiar Color</button>
  `,
  styles: `
    button {
      margin-top: 12px;
    }
  `,
})
export class BindingsComponent {
  protected generateRandomHexColor(): string {
    return (
      '#' +
      Math.floor(Math.random() * 16777215)
        .toString(16)
        .padStart(6, '0')
    );
  }

  protected changeColor() {}
}
