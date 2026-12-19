import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AddTodoComponent } from './components/add-todo/add-todo';
import { TodoListComponent } from './components/todo-list/todo-list';
import { WeeklyBilanComponent } from './components/weekly-bilan/weekly-bilan';
import { TaskService, VisionService } from './core';

/**
 * Composant racine de l'application Visionalign
 * Gère l'orchestration entre les services et les composants
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, AddTodoComponent, TodoListComponent, WeeklyBilanComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly router = inject(Router);
  private readonly taskService = inject(TaskService);
  private readonly visionService = inject(VisionService);

  public readonly isBilanMode = signal(false);

  // Signals provenant des services
  public readonly tasks = this.taskService.tasks;
  public readonly visionLT = this.visionService.visionLT;
  public readonly visionCT = this.visionService.visionCT;
  public readonly totalFocus = this.taskService.totalFocus;
  public readonly completedTasks = this.taskService.completedTasks;
  public readonly performanceEmoji = this.taskService.performanceEmoji;

  // Computed properties
  public readonly visionsRemplies = computed(() => this.visionService.areBothVisionsFilled());

  public readonly isBilanVisible = computed(() => this.tasks().length === 0);

  public readonly tasksDone = this.completedTasks;


  /**
   * Vérifie si nous sommes sur la page principale
   */
  public isMainPage(): boolean {
    return this.router.url === '/';
  }

  /**
   * Reprend l'édition (quitte le mode bilan)
   */
  public reprendreEdition(): void {
    this.isBilanMode.set(false);
  }

  /**
   * Récupère un message de félicitations basé sur la progression
   */
  public getCongratulationMessage(): string {
    const stats = this.taskService.getStatistics();
    const ratio = stats.completionRate;

    if (ratio >= 0.8) {
      return 'Ta vision se rapproche à grands pas ! 🚀';
    }
    if (ratio >= 0.5) {
      return 'Une journée de plus vers ton succès. ✨';
    }
    return 'Chaque petit pas compte. On continue ! 🌱';
  }

  /**
   * Ajoute une nouvelle tâche
   */
  public addNewTask(data: { text: string; focus: number }): void {
    this.taskService.addTask(data);
  }

  /**
   * Bascule l'état d'une tâche
   */
  public toggleTask(id: number): void {
    this.taskService.toggleTask(id);
  }

  /**
   * Supprime une tâche
   */
  public deleteTask(id: number): void {
    this.taskService.deleteTask(id);
  }

  /**
   * Met à jour la vision long terme
   */
  public updateVisionLT(vision: string): void {
    this.visionService.setVisionLT(vision);
  }

  /**
   * Met à jour la vision court terme
   */
  public updateVisionCT(vision: string): void {
    this.visionService.setVisionCT(vision);
  }

  /**
   * Prépare pour le jour suivant (réinitialise les tâches)
   */
  public preparerDemain(): void {
    this.taskService.clearAllTasks();
  }

  /**
   * Clôture la journée en préparant pour le jour suivant
   */
  public cloturerJournee(): void {
    this.isBilanMode.set(true);
    this.preparerDemain();
  }
}
