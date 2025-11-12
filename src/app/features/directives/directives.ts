import { Component } from '@angular/core';
import { HighlightDirective } from '../../shared/ui/directives/highlight.directive';

@Component({
  selector: 'app-directives',
  standalone: true,
  imports: [HighlightDirective],
  template: `
    <h2>Directives</h2>
    <p>Hover over the elements below to see the highlight directive in action:</p>
    <div class="directives-examples">
      <p appHighlight>Hover (default)</p>
      <p appHighlight [highlightColor]="'lightgreen'">Hover (light green)</p>
      <p appHighlight [highlightColor]="'#ffb3ba'">Hover (pink)</p>
    </div>
  `,
  styles: [
    `
      .directives-examples {
        display: flex;
        gap: 16px;
        margin-top: 20px;
        flex-wrap: wrap;
      }

      .directives-examples p {
        padding: 12px 16px;
        border: 1px solid #e5e7eb;
        border-radius: 8px;
        cursor: pointer;
        margin: 0;
      }
    `,
  ],
})
export class DirectivesComponent {}
