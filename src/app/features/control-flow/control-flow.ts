import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-control-flow',
  standalone: true,
  imports: [FormsModule],
  template: `
    <h2>Angular Control Flow</h2>

    <label>
      Filter:
      <select [(ngModel)]="filter">
        <option value="all">All</option>
        <option value="active">Active</option>
        <option value="done">Done</option>
      </select>
    </label>

    <hr />

    @switch (filter) {
      @case ('all') {
        <p>Showing <strong>all</strong> tasks</p>
      }
      @case ('active') {
        <p>Showing <strong>active</strong> tasks</p>
      }
      @case ('done') {
        <p>Showing <strong>completed</strong> tasks</p>
      }
      @default {
        <p>Unknown filter</p>
      }
    }

    @if (filteredTodos().length === 0) {
      <p>No hay tareas</p>
    } @else {
      <ul>
        @for (todo of filteredTodos(); track todo.id) {
          <li>
            <input
              type="checkbox"
              [checked]="todo.done"
              (change)="toggle(todo)"
            />
            <span>{{ todo.title }}</span>

            @if (todo.done) {
              <span class="badge">✔ Done</span>
            }
          </li>
        }
      </ul>
    }
  `,
  styleUrl: './control-flow.css',
})
export class ControlFlowComponent {
  filter = 'all';

  private todos = [
    { id: 1, title: 'Learn Angular 17 control flow', done: true },
    { id: 2, title: 'Build a demo component', done: false },
    { id: 3, title: 'Review docs', done: false },
  ];

  toggle(todo: any) {
    todo.done = !todo.done;
  }

  filteredTodos() {
    switch (this.filter) {
      case 'active':
        return this.todos.filter((t) => !t.done);
      case 'done':
        return this.todos.filter((t) => t.done);
      default:
        return this.todos;
    }
  }
}
