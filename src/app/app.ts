import { Component } from '@angular/core';
import { NavbarComponent } from './shared/ui/navbar';
import { RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-root',
  imports: [NavbarComponent, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // userRating = 3;
  // ratingChange(newRating: number) {
  //   this.userRating = newRating;
  // }
}
