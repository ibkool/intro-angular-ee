import { Component, input, output } from '@angular/core';
import { StarComponent } from './star';

@Component({
  selector: 'app-rating',
  standalone: true,
  imports: [StarComponent],
  template: `
    <h2>Component Communication</h2>
    <div class="rating-container">
      <p>{{ label() }}</p>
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
  label = input<string>('Rating Component');
  rating = input(0);
  ratingChange = output<number>();

  stars = Array(5).fill(0);

  rate(value: number) {
    this.ratingChange.emit(value);
  }
}
