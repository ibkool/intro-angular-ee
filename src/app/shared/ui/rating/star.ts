import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-star',
  standalone: true,
  template: ` <span (click)="onClick()" [class.filled]="isFilled()" class="star">*</span> `,
  styles: [
    `
      .star {
        cursor: pointer;
        font-size: 2rem;
        color: lightgray;
        transition: color 0.2s ease-in-out;
        user-select: none;
      }

      .star.filled {
        color: gold;
      }

      .star:hover {
        transform: scale(1.1);
      }
    `,
  ],
})
export class StarComponent {
  isFilled = input<boolean>(false);
  clicked = output<void>();

  onClick() {
    this.clicked.emit();
  }
}
