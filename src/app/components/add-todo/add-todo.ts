import { Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-todo',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-todo.html',
  styleUrl: './add-todo.css'
})
export class AddTodoComponent {
  text = signal('');
  focus = signal(20); // Valeur par défaut
  
  // On émet l'objet structuré vers le composant App
  add = output<{text: string, focus: number}>();

  emitAdd() {
    if (this.text().trim()) {
      this.add.emit({
        text: this.text(),
        focus: this.focus()
      });
      
      // Reset des champs pour la prochaine saisie
      this.text.set('');
      this.focus.set(20); 
    }
  }
}