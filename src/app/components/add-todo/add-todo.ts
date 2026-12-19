import { Component, computed, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-todo',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-todo.html',
  styleUrl: './add-todo.css',
})
export class AddTodoComponent {
  text = signal('');
  focus = signal(20); // Valeur par défaut
  totalFocus = input(0); // Reçoit le focus total des tâches existantes

  public readonly focusDisponible = computed(() => 100 - this.totalFocus());

  public readonly maxFocus = computed(() => Math.max(5, this.focusDisponible() + this.focus()));

  public readonly canAddTask = computed(
    () => this.text().trim().length > 0 && this.totalFocus() + this.focus() <= 100,
  );

  // On émet l'objet structuré vers le composant App
  add = output<{ text: string; focus: number }>();

  emitAdd() {
    if (this.canAddTask()) {
      this.add.emit({
        text: this.text(),
        focus: this.focus(),
      });

      // Reset des champs pour la prochaine saisie
      this.text.set('');
      this.focus.set(20);
    }
  }
}
