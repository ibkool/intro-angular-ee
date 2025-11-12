import { Component, signal } from '@angular/core';
import { RatingComponent } from '../../shared/ui/rating/rating';

@Component({
  selector: 'app-component-communication',
  standalone: true,
  imports: [RatingComponent],
  templateUrl: './component-communication.html',
  styleUrl: './component-communication.css',
})
export class ComponentCommunicationComponent {
  currentRating = signal(0);
  serviceRating = signal(0);
  productRating = signal(0);
  overallRating = signal(0);
  ratingLabel = signal('Your Rating');

  onRatingChange(rating: number) {
    this.currentRating.set(rating);
  }

  getRatingMessage(): string {
    const rating = this.currentRating();
    switch (rating) {
      case 1:
        return 'We appreciate your feedback. We will work to improve.';
      case 2:
        return 'Thank you for your feedback. We are working on improvements.';
      case 3:
        return 'Thank you! We are glad you had an okay experience.';
      case 4:
        return 'Great! We are happy you had a good experience.';
      case 5:
        return 'Excellent! We are thrilled you loved it!';
      default:
        return '';
    }
  }
}
