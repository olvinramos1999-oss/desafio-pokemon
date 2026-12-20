import { Component, inject, computed } from '@angular/core';
import { Card } from '../../../shared/card/card';
import { ProfileStore } from '../../../core/services/profile.store';

@Component({
  imports: [Card],
  selector: 'app-profile-summary',
  styleUrl: './profile-summary.css',
  templateUrl: './profile-summary.html',
})
export class ProfileSummary {
  readonly store = inject(ProfileStore);
  hobbies = computed(() => this.store.profile()?.hobby.join(', ') || '—');
}
