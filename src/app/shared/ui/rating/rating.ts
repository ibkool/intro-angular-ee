import { Component, input, output } from '@angular/core';
import { StarComponent } from './star';

@Component({
  selector: 'app-rating',
  standalone: true,
  imports: [StarComponent],
  template: `
    <div class="rating-container">
      @if (label()) {
        <p class="rating-label">{{ label() }}</p>
      }
      <div class="stars-container">
        @for (star of stars; track $index; let i = $index) {
          <app-star [isFilled]="i < rating()" (clicked)="rate(i + 1)" />
        }
        <span class="rating-display">{{ rating() }}/5</span>
      </div>
    </div>
  `,
  styleUrl: './rating.css',
})
export class RatingComponent {
  label = input<string>('');
  rating = input<number>(0);
  ratingChange = output<number>();

  stars = Array(5).fill(0);

  rate(value: number) {
    this.ratingChange.emit(value);
  }
}
