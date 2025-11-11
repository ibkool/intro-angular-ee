import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; // for ngModel

@Component({
  selector: 'app-control-flow',
  standalone: true,
  imports: [FormsModule],
  template: `
    <h2>Angular Control Flow</h2>

    <label>
      Filter:
      <select>
        <option value="all">All</option>
        <option value="active">Active</option>
        <option value="done">Done</option>
      </select>
    </label>

    <hr />

    <ul>
      <li>
        <input type="checkbox" />
        <span></span>
        <span class="badge">✔ Done</span>
      </li>
    </ul>
  `,
  styleUrl: './control-flow.css',
})
export class ControlFlowComponent {
  private todos = [
    { id: 1, title: 'Learn Angular 17 control flow', done: true },
    { id: 2, title: 'Build a demo component', done: false },
    { id: 3, title: 'Review docs', done: false },
  ];

  toggle(todo: any) {}

  filteredTodos() {}
}
