import { Inject, inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { ProfileStore } from '../../core/services/profile.store';

export const profileGuard: CanActivateFn = () => {
   const store = inject(ProfileStore);
   return store.profile() ? true : Inject(Router).createUrlTree(['/profile']);
};

