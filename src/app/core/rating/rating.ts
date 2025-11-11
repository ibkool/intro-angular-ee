import { Component, input, output } from '@angular/core';
import { StarComponent } from './star';

@Component({
  selector: 'app-rating',
  standalone: true,
  imports: [StarComponent],
  template: `
    <h2>Component Communication</h2>
    <div class="rating-container">
      <p></p>
      <div class="stars-container">
        <span class="rating-display">/5</span>
      </div>
    </div>
  `,
  styleUrl: './rating.css',
})
export class RatingComponent {
  rate(value: number) {}
}
