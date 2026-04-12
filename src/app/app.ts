import { Component, signal, computed, effect, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router'; // Import Router indispensable
import { AddTodoComponent } from './components/add-todo/add-todo';
import { TodoListComponent } from './components/todo-list/todo-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    AddTodoComponent, 
    TodoListComponent, 
    RouterOutlet, 
    RouterLink, 
    RouterLinkActive
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private platformId = inject(PLATFORM_ID);
  private router = inject(Router); // Injection du router pour détecter la page active

  visionLT = signal('');
  visionCT = signal('');
  tasks = signal<{id: number, text: string, done: boolean, focus: number}[]>([]);
  isBilanVisible = signal(false);

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.visionLT.set(localStorage.getItem('visionLT') || '');
      this.visionCT.set(localStorage.getItem('visionCT') || '');
      const savedTasks = localStorage.getItem('tasks');
      if (savedTasks) this.tasks.set(JSON.parse(savedTasks));
    }

    effect(() => {
      if (isPlatformBrowser(this.platformId)) {
        localStorage.setItem('visionLT', this.visionLT());
        localStorage.setItem('visionCT', this.visionCT());
        localStorage.setItem('tasks', JSON.stringify(this.tasks()));
      }
    });
  }

  // --- LOGIQUE DE NAVIGATION ---
  // Cette fonction permet d'afficher ton contenu actuel SEULEMENT sur l'accueil
  isMainPage() {
    return this.router.url === '/';
  }

  visionsRemplies = computed(() => 
    this.visionLT().trim().length >= 5 && this.visionCT().trim().length >= 5
  );

  totalFocus = computed(() => this.tasks().reduce((acc, t) => acc + (t.focus || 0), 0));
  tasksDone = computed(() => this.tasks().filter(t => t.done).length);

  performanceEmoji = computed(() => {
    if (this.tasks().length === 0) return '🎯';
    const ratio = (this.tasksDone() / this.tasks().length);
    if (ratio >= 0.8) return '🔥';
    if (ratio >= 0.5) return '⚡';
    return '🌱';
  });

  getCongratulationMessage() {
    const ratio = this.tasks().length > 0 ? (this.tasksDone() / this.tasks().length) : 0;
    if (ratio >= 0.8) return "Ta vision se rapproche à grands pas ! 🚀";
    if (ratio >= 0.5) return "Une journée de plus vers ton succès. ✨";
    return "Chaque petit pas compte. On continue ! 🌱";
  }

  addNewTask(data: { text: string, focus: number }) {
    this.tasks.update(t => [...t, { id: Date.now(), text: data.text, done: false, focus: data.focus }]);
  }

  toggleTask(id: number) {
    this.tasks.update(t => t.map(task => task.id === id ? { ...task, done: !task.done } : task));
  }

  deleteTask(id: number) {
    this.tasks.update(t => t.filter(task => task.id !== id));
  }

  cloturerJournee() { this.isBilanVisible.set(true); }
  reprendreEdition() { this.isBilanVisible.set(false); }
  preparerDemain() { this.tasks.set([]); this.isBilanVisible.set(false); }
}