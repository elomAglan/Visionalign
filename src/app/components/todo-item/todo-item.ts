import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-todo-item',
  standalone: true,
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.css',
})
export class TodoItemComponent {
  // Toujours notre objet tâche avec le focus
  todo = input.required<{ id: number; text: string; done: boolean; focus: number }>();

  // Événements pour le parent
  toggle = output<void>();
  remove = output<void>();
}
