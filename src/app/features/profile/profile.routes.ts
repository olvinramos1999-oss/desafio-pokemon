import { Routes } from '@angular/router';
import { profileGuard, teamGuard } from './profile.guard';

export const routes: Routes = [
    { path: '', loadComponent: () => import('./profile-setup/profile-setup').then((c) => c.ProfileSetup) },
    { path: 'team', canActivate: [profileGuard], loadComponent: () => import('./team-selection/team-selection').then((c) => c.TeamSelection) },
    { path: 'team/summary',  canActivate: [teamGuard], loadComponent: () => import('./team-summary/team-summary').then((c) => c.TeamSummary) }
];