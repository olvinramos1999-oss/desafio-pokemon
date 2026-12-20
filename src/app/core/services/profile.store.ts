import { Injectable, computed, signal } from '@angular/core';
import { ProfileData } from '../../features/profile/modules/profile.module';

@Injectable({ providedIn: 'root' })
export class ProfileStore {
  readonly profile = signal<ProfileData | null>(null);
  readonly photoUrl = signal<string | null>(null);
  readonly team = signal<number[]>([]);

  readonly age = computed(() => {
    const birthday = this.profile()?.birthday;
    if (!birthday) return null;

    const [y, m, d] = birthday.split('-').map(Number);
    const today = new Date();
    let age = today.getFullYear() - y;
    const hadBirthday =
      today.getMonth() + 1 > m || (today.getMonth() + 1 === m && today.getDate() >= d);
    return hadBirthday ? age : age - 1;
  });

 setPhoto(file: File | null) {
    const old = this.photoUrl();
    if (old) URL.revokeObjectURL(old);
    this.photoUrl.set(file ? URL.createObjectURL(file) : null);
  }
}