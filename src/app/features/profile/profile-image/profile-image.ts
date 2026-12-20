import { Component, computed, signal, inject} from '@angular/core';
import { Card } from '../../../shared/card/card';
import { ProfileStore } from '../../../core/services/profile.store';

@Component({
  imports: [Card],
  selector: 'app-profile-image',
  styleUrl: './profile-image.css',
  templateUrl: './profile-image.html',
})
export class ProfileImage {
  private store = inject(ProfileStore);

  preview = this.store.photoUrl;             
  fileName = signal(this.store.photoName());

  fileBase = computed(() => {
    const name = this.fileName();
    return name.slice(0, Math.max(0, name.length - 8));
  });
  fileEnd = computed(() => this.fileName().slice(-8))

  onFileSelected(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.store.setPhoto(file);
    this.fileName.set(file.name);
  }

  remove() {
    this.store.setPhoto(null);
    this.fileName.set('');
  }
}
