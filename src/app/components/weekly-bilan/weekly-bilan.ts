import { Component, signal, computed, inject, PLATFORM_ID, OnInit } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-weekly-bilan',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './weekly-bilan.html',
})
export class WeeklyBilanComponent implements OnInit {
  private platformId = inject(PLATFORM_ID);

  // Signaux pour les données
  tasks = signal<any[]>([]);
  visionLT = signal('');
  visionCT = signal('');

  ngOnInit() {
    // On récupère les données uniquement si on est sur le navigateur
    if (isPlatformBrowser(this.platformId)) {
      const savedTasks = localStorage.getItem('tasks');
      this.tasks.set(savedTasks ? JSON.parse(savedTasks) : []);
      this.visionLT.set(localStorage.getItem('visionLT') || '');
      this.visionCT.set(localStorage.getItem('visionCT') || '');
    }
  }

  // Statistiques calculées
  stats = computed(() => {
    const total = this.tasks().length;
    const done = this.tasks().filter(t => t.done).length;
    const focus = this.tasks().reduce((acc, t) => acc + (t.focus || 0), 0);
    
    return {
      total,
      done,
      percent: total > 0 ? Math.round((done / total) * 100) : 0,
      totalFocus: focus,
      status: focus > 150 ? 'Surcharge' : focus > 100 ? 'Intense' : 'Équilibré'
    };
  });
}