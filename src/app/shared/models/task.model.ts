/**
 * Représente une tâche dans l'application Visionalign
 */
export interface Task {
  /** Identifiant unique de la tâche (timestamp) */
  id: number;

  /** Contenu/description de la tâche */
  text: string;

  /** Statut d'accomplissement de la tâche */
  done: boolean;

  /** Niveau de focus requis (1-100) */
  focus: number;

  /** Date de création */
  createdAt?: Date;

  /** Date de modification */
  updatedAt?: Date;
}

/**
 * Données nécessaires pour créer une nouvelle tâche
 */
export interface CreateTaskInput {
  text: string;
  focus: number;
}

/**
 * Statistiques des tâches pour un jour
 */
export interface TaskStatistics {
  total: number;
  completed: number;
  completionRate: number;
  totalFocus: number;
  averageFocus: number;
}
