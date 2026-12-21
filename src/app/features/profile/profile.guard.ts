import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { ProfileStore } from '../../core/services/profile.store';

export const profileGuard: CanActivateFn = () =>
  !!inject(ProfileStore).profile() || inject(Router).createUrlTree(['/profile']);

export const teamGuard: CanActivateFn = () =>
  inject(ProfileStore).team().length === 3 || inject(Router).createUrlTree(['/profile/team']);