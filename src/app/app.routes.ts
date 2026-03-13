import {Routes} from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/dashboard').then(m => m.DashboardComponent)
  },
  {
    path: 'modules',
    loadComponent: () => import('./modules/modules').then(m => m.ModulesComponent)
  },
  {
    path: 'frameworks',
    loadComponent: () => import('./frameworks/frameworks').then(m => m.FrameworksComponent)
  },
  {
    path: 'diagnostics',
    loadComponent: () => import('./diagnostics/diagnostics').then(m => m.DiagnosticsComponent)
  },
  {
    path: 'settings',
    loadComponent: () => import('./settings/settings').then(m => m.SettingsComponent)
  }
];
