import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-star',
  standalone: true,
  template: ` <span class="star">★</span> `,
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
  clickStar() {}
}
