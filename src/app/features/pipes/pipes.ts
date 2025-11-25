// pipes-demo.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { KebabToTitlePipe } from '../../shared/ui/pipes/kebab-to-title.pipe';

@Component({
  selector: 'app-pipes',
  standalone: true,
  imports: [CommonModule, KebabToTitlePipe],
  templateUrl: './pipes.html',
  styles: [
    `
      h2 {
        margin-bottom: 12px;
      }
      p {
        margin: 0.25rem 0;
      }
      .pipes-container {
        display: flex;
        gap: 48px;
      }
      .pipes-section {
        display: flex;
        flex-direction: column;
        gap: 8px;
        background-color: lightblue;
        padding: 12px;
        border-radius: 8px;
      }
    `,
  ],
})
export class PipesComponent {
  today = new Date();
  name = 'Angular Pipes';
  kebabName = 'angular-pipes';
  price = 1234.56;
  completion = 0.876;
  asyncMessage = new Promise<string>((resolve) =>
    setTimeout(() => resolve('Async data loaded!'), 2000),
  );
}
