/**
 * Type pour les visions long terme et court terme
 */
export type VisionType = 'short' | 'long';

/**
 * Données de vision
 */
export interface Vision {
  short: string;
  long: string;
}

/**
 * État global de l'application
 */
export interface AppState {
  visionLT: string;
  visionCT: string;
  tasks: Array<Record<string, unknown>>;
  isBilanVisible: boolean;
}
