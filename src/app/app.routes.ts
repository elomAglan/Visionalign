import { Routes } from '@angular/router';
import { App } from './app'; // Importe la classe 'App' depuis app.ts
import { WeeklyBilanComponent } from './components/weekly-bilan/weekly-bilan';

export const routes: Routes = [
  { 
    path: '', 
    component: App, // Utilise la classe 'App' ici
    title: 'VisionAlign - Aujourd’hui' 
  },
  { 
    path: 'semaine', 
    component: WeeklyBilanComponent,
    title: 'VisionAlign - Bilan Hebdo' 
  },
  { 
    path: '**', 
    redirectTo: '' 
  }
];