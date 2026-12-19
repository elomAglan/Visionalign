import { Component, input, output } from '@angular/core';
import { TodoItemComponent } from '../todo-item/todo-item';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [TodoItemComponent],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css',
})
export class TodoListComponent {
  // Typage précis pour bénéficier de l'auto-complétion
  items = input.required<{ id: number; text: string; done: boolean; focus: number }[]>();

  // On relaie l'ID (number) au parent (AppComponent)
  toggleTodo = output<number>();
  removeTodo = output<number>();
}
