import { Injectable, computed, signal } from '@angular/core';
import { ProfileData } from '../models/profile.module';
import { calculateAge, ADULT_AGE } from '../utils/age';

@Injectable({ providedIn: 'root' })
export class ProfileStore {
  private readonly _profile = signal<ProfileData | null>(null);
  private readonly _photoUrl = signal<string | null>(null);
  private readonly _team = signal<number[]>([]);
  private readonly _photoName = signal('');
  readonly photoName = this._photoName.asReadonly();

  readonly profile = this._profile.asReadonly();
  readonly photoUrl = this._photoUrl.asReadonly();
  readonly team = this._team.asReadonly();

  readonly hasProfile = computed(() => this._profile() !== null);
  readonly hasTeam = computed(() => this._team().length === 3);


  readonly age = computed(() => calculateAge(this._profile()?.birthday));
  readonly isAdult = computed(() => (this.age() ?? 0) >= ADULT_AGE);

  setProfile(data: ProfileData) {
    this._profile.set(data);
  }


  setPhoto(file: File | null) {
    const old = this._photoUrl();
    if (old) URL.revokeObjectURL(old);
    this._photoUrl.set(file ? URL.createObjectURL(file) : null);
    this._photoName.set(file?.name ?? '');
  }

  setTeam(ids: number[]) {
    this._team.set([...ids]);
  }


  reset() {
    this.setPhoto(null);
    this._profile.set(null);
    this._team.set([]);
  }
}