import { Injectable, signal, computed, effect, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import type { Task, CreateTaskInput, TaskStatistics } from '../../shared/models';

/**
 * Service gérant la logique métier des tâches
 * Responsabilités :
 * - CRUD des tâches
 * - Persistance localStorage
 * - Calcul des statistiques
 */
@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly STORAGE_KEY = 'visionalign_tasks';

  private readonly tasksSignal = signal<Task[]>([]);

  /** Tâches actuelles (read-only) */
  public readonly tasks = this.tasksSignal.asReadonly();

  /** Nombre total de tâches */
  public readonly totalTasks = computed(() => this.tasksSignal().length);

  /** Nombre de tâches complétées */
  public readonly completedTasks = computed(
    () => this.tasksSignal().filter((task) => task.done).length,
  );

  /** Taux de complétude (0-1) */
  public readonly completionRate = computed(() => {
    const total = this.totalTasks();
    return total === 0 ? 0 : this.completedTasks() / total;
  });

  /** Focus total accumulé */
  public readonly totalFocus = computed(() =>
    this.tasksSignal().reduce((acc, task) => acc + task.focus, 0),
  );

  /** Focus moyen par tâche */
  public readonly averageFocus = computed(() => {
    const total = this.totalTasks();
    return total === 0 ? 0 : this.totalFocus() / total;
  });

  /** Emoji de performance basé sur le taux de complétude */
  public readonly performanceEmoji = computed(() => {
    const rate = this.completionRate();
    if (this.totalTasks() === 0) {
      return '🎯';
    }
    if (rate >= 0.8) {
      return '🔥';
    }
    if (rate >= 0.5) {
      return '⚡';
    }
    return '🌱';
  });

  constructor() {
    this.initializeFromStorage();
    this.syncToStorage();
  }

  /**
   * Charge les tâches depuis le localStorage au démarrage
   */
  private initializeFromStorage(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const stored = localStorage.getItem(this.STORAGE_KEY);
    if (stored) {
      try {
        const tasks = JSON.parse(stored) as Task[];
        this.tasksSignal.set(tasks);
      } catch (error) {
        console.error('Erreur lors de la lecture du localStorage', error);
      }
    }
  }

  /**
   * Synchronise les tâches vers le localStorage à chaque changement
   */
  private syncToStorage(): void {
    effect(() => {
      if (isPlatformBrowser(this.platformId)) {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.tasksSignal()));
      }
    });
  }

  /**
   * Ajoute une nouvelle tâche
   */
  public addTask(input: CreateTaskInput): void {
    const newTask: Task = {
      id: Date.now(),
      text: input.text,
      focus: input.focus,
      done: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.tasksSignal.update((tasks) => [...tasks, newTask]);
  }

  /**
   * Bascule l'état de complétude d'une tâche
   */
  public toggleTask(id: number): void {
    this.tasksSignal.update((tasks) =>
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done, updatedAt: new Date() } : task,
      ),
    );
  }

  /**
   * Supprime une tâche
   */
  public deleteTask(id: number): void {
    this.tasksSignal.update((tasks) => tasks.filter((task) => task.id !== id));
  }

  /**
   * Obtient une tâche par son ID
   */
  public getTask(id: number): Task | undefined {
    return this.tasksSignal().find((task) => task.id === id);
  }

  /**
   * Met à jour une tâche
   */
  public updateTask(id: number, partial: Partial<Task>): void {
    this.tasksSignal.update((tasks) =>
      tasks.map((task) => (task.id === id ? { ...task, ...partial, updatedAt: new Date() } : task)),
    );
  }

  /**
   * Réinitialise toutes les tâches
   */
  public clearAllTasks(): void {
    this.tasksSignal.set([]);
  }

  /**
   * Récupère les statistiques actuelles
   */
  public getStatistics(): TaskStatistics {
    return {
      total: this.totalTasks(),
      completed: this.completedTasks(),
      completionRate: this.completionRate(),
      totalFocus: this.totalFocus(),
      averageFocus: this.averageFocus(),
    };
  }
}
