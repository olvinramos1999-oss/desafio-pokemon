import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', loadComponent: () => import('./profile-setup/profile-setup').then((c) => c.ProfileSetup) },
    { path: 'team', loadComponent: () => import('./team-selection/team-selection').then((c) => c.TeamSelection) },
     { path: 'team/summary', loadComponent: () => import('./team-summary/team-summary').then((c) => c.TeamSummary) }
];