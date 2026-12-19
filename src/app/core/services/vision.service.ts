import { Injectable, signal, effect, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import type { Vision } from '../../shared/models';

/**
 * Service gérant les visions (long terme et court terme)
 * Responsabilités :
 * - Gestion des visions
 * - Persistance localStorage
 */
@Injectable({
  providedIn: 'root',
})
export class VisionService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly STORAGE_KEY_LT = 'visionalign_visionLT';
  private readonly STORAGE_KEY_CT = 'visionalign_visionCT';

  private readonly visionLTSignal = signal<string>('');
  private readonly visionCTSignal = signal<string>('');

  /** Vision long terme (read-only) */
  public readonly visionLT = this.visionLTSignal.asReadonly();

  /** Vision court terme (read-only) */
  public readonly visionCT = this.visionCTSignal.asReadonly();

  constructor() {
    this.initializeFromStorage();
    this.syncToStorage();
  }

  /**
   * Charge les visions depuis le localStorage au démarrage
   */
  private initializeFromStorage(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const lt = localStorage.getItem(this.STORAGE_KEY_LT) || '';
    const ct = localStorage.getItem(this.STORAGE_KEY_CT) || '';

    this.visionLTSignal.set(lt);
    this.visionCTSignal.set(ct);
  }

  /**
   * Synchronise les visions vers le localStorage à chaque changement
   */
  private syncToStorage(): void {
    effect(() => {
      if (isPlatformBrowser(this.platformId)) {
        localStorage.setItem(this.STORAGE_KEY_LT, this.visionLTSignal());
        localStorage.setItem(this.STORAGE_KEY_CT, this.visionCTSignal());
      }
    });
  }

  /**
   * Met à jour la vision long terme
   */
  public setVisionLT(vision: string): void {
    this.visionLTSignal.set(vision);
  }

  /**
   * Met à jour la vision court terme
   */
  public setVisionCT(vision: string): void {
    this.visionCTSignal.set(vision);
  }

  /**
   * Vérifie si les deux visions sont remplies (minimum 5 caractères)
   */
  public areBothVisionsFilled(): boolean {
    return this.visionLTSignal().trim().length >= 5 && this.visionCTSignal().trim().length >= 5;
  }

  /**
   * Récupère les deux visions
   */
  public getVisions(): Vision {
    return {
      short: this.visionCTSignal(),
      long: this.visionLTSignal(),
    };
  }

  /**
   * Réinitialise les deux visions
   */
  public clearVisions(): void {
    this.visionLTSignal.set('');
    this.visionCTSignal.set('');
  }
}
